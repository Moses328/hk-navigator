#!/usr/bin/env node
/**
 * Extracts the Hong Kong Anti-Drift Address Engine from google_maps_navigator.html
 * into standalone hk-nav-engine.js so Moses328/Moses (領航者) and any other app
 * automatically receive every address-parsing, block-name, ALS, AI, and Google Maps
 * Places (New) update published here.
 */
const fs = require('fs');
const path = require('path');

const repoDir = path.resolve(__dirname, '..');
const srcHtml = path.join(repoDir, 'google_maps_navigator.html');
const verFile = path.join(repoDir, 'version.json');
const outFile = path.join(repoDir, 'hk-nav-engine.js');

const html = fs.readFileSync(srcHtml, 'utf8');
const verJson = JSON.parse(fs.readFileSync(verFile, 'utf8'));
const version = verJson.version || 'v1.1.0';

const startMarker = '// === HK_NAV_ENGINE_START ===';
const endMarker = '// === HK_NAV_ENGINE_END ===';
const startIdx = html.indexOf(startMarker);
const endIdx = html.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
  throw new Error('Could not locate HK_NAV_ENGINE_START / HK_NAV_ENGINE_END markers in google_maps_navigator.html');
}

const engineBody = html.slice(startIdx + startMarker.length, endIdx);

const output = `/* Auto-generated from google_maps_navigator.html (${version}) — DO NOT EDIT DIRECTLY.
 * Single Source of Truth for HK Anti-Drift Address Engine.
 * Live URL: https://moses328.github.io/hk-navigator/hk-nav-engine.js
 */
(function (global) {
  'use strict';

${engineBody}

  function pickPreferredStyleQuery(rec, parsed, fallbackName) {
    const estate = (rec && rec.estate) || (parsed && parsed.estateGuess) || '';
    const styleRule = estate && GMAPS_VERIFIED_BLOCK_STYLE[estate];
    if (isCommercialNoBlockBuilding(estate) || (styleRule && styleRule.style === 'no_block')) {
      return estate || fallbackName;
    }
    const variants = generateBlockVariants(rec, parsed);
    if (variants && variants.length > 0) {
      if (styleRule && styleRule.style) {
        const hit = variants.find(v => v.style === styleRule.style);
        if (hit && hit.query) return hit.query;
      }
      if (variants[0] && variants[0].query) return variants[0].query;
    }
    return fallbackName;
  }

  /**
   * Synchronous anti-drift resolver for instant UI / 定位屋苑 extraction.
   * Returns { canonical, query, label, lat, lng, exactCoords, place_id, confidence, parsed } or null.
   */
  function resolveSync(rawInput) {
    const raw = String(rawInput || '').trim();
    if (!raw) return null;
    const parsed = parseHKAddress(raw);
    if (!parsed) return null;

    // 0. User-taught learned rules (100% ground truth, highest priority)
    const learned = matchLearnedRule(raw, parsed);
    if (learned && learned.canonical) {
      return {
        ...learned,
        street: parsed.streetFallback || '',
        parsed
      };
    }

    // 1. Offline ALS-verified exact match (exact canonical + exact WGS84 coords)
    const offlineHits = searchOfflineVerified(parsed);
    if (offlineHits && offlineHits.length > 0 && (offlineHits[0].rankScore || 0) >= 60) {
      const top = offlineHits[0];
      const baseCanonical = top.canonical || formatCanonicalName(top);
      const finalQuery = pickPreferredStyleQuery(top, parsed, baseCanonical);
      return {
        canonical: finalQuery,
        query: finalQuery,
        label: finalQuery,
        lat: Number.isFinite(top.lat) ? top.lat : null,
        lng: Number.isFinite(top.lng) ? top.lng : null,
        exactCoords: Number.isFinite(top.lat) && Number.isFinite(top.lng),
        street: top.street || '',
        place_id: '',
        confidence: top.flags && top.flags.blockExact ? 'exact' : 'estate',
        parsed
      };
    }

    // 2. Pure rule-based anti-drift extraction (English->Chinese, generic->street, village, institution, commercial drop-block)
    let bestName = String(parsed.cleaned || parsed.coreQuery || '').trim();
    if (!bestName) return null;

    const estGuess = parsed.estateGuess || Object.keys(GMAPS_VERIFIED_BLOCK_STYLE).find(k => bestName.startsWith(k)) || '';
    const synthRec = {
      estate: estGuess,
      phaseRaw: parsed.phaseNum ? formatPhaseNice(parsed.phaseNum) : '',
      phaseNum: parsed.phaseNum || '',
      subZone: parsed.subZone || '',
      blockNo: parsed.blockId || '',
      blockDesc: parsed.blockId ? '座' : '',
      building: parsed.chineseBlockName || '',
      chineseBlockName: parsed.chineseBlockName || '',
      canonical: bestName
    };
    bestName = pickPreferredStyleQuery(synthRec, parsed, bestName);
    if (isCommercialNoBlockBuilding(bestName)) {
      bestName = bestName.replace(/(?:第?\s*[0-9一二三四五六七八九十A-Za-z]+\s*[座棟幢])$/, '').trim() || bestName;
    }

    return {
      canonical: bestName,
      query: bestName,
      label: bestName,
      lat: null,
      lng: null,
      exactCoords: false,
      street: parsed.streetFallback || '',
      place_id: '',
      confidence: parsed.translatedFromEn ? 'translated' : 'parsed',
      parsed
    };
  }

  /**
   * Full async anti-drift resolver:
   * Learned rules -> Local rules -> HK Gov ALS API -> optional Google Maps Places API (New) & AI.
   */
  async function resolveAsync(rawInput, opts) {
    const raw = String(rawInput || '').trim();
    if (!raw) return null;

    // Respect user-taught learned rules as 100% canonical truth (only enrich coords if missing)
    const learned = matchLearnedRule(raw);
    if (learned && learned.canonical) {
      if (learned.exactCoords) return learned;
      try {
        const res = await resolveHKAddress(learned.canonical, opts && opts.onProgress);
        if (res && res.best && Number.isFinite(res.best.lat) && Number.isFinite(res.best.lng)) {
          return {
            ...learned,
            lat: res.best.lat,
            lng: res.best.lng,
            exactCoords: true,
            street: res.best.street || ''
          };
        }
      } catch (_) {}
      return learned;
    }

    const result = await resolveHKAddress(raw, opts && opts.onProgress);
    if (!result || !result.best) return resolveSync(raw);

    let best = result.best;
    const parsed = result.parsed;
    let chosenQuery = best.canonical || formatCanonicalName(best);
    let placeId = '';

    // Run Google Maps Places (New) / rule variant verification if available
    try {
      const verified = await verifyBlockVariants(best, parsed);
      if (verified) {
        best = verified;
        if (verified.variantAudit && verified.variantAudit.chosenQuery) {
          chosenQuery = verified.variantAudit.chosenQuery;
        } else if (verified.canonical) {
          chosenQuery = verified.canonical;
        }
        if (verified.gmapsVerified && verified.gmapsVerified.placeId) {
          placeId = verified.gmapsVerified.placeId;
        }
      }
    } catch (_) {}

    return {
      canonical: chosenQuery,
      query: chosenQuery,
      label: chosenQuery,
      lat: Number.isFinite(best.lat) ? best.lat : null,
      lng: Number.isFinite(best.lng) ? best.lng : null,
      exactCoords: Number.isFinite(best.lat) && Number.isFinite(best.lng),
      street: best.street || '',
      place_id: placeId,
      source: best.source || result.source || 'HKNavEngine',
      confidence: best.flags && best.flags.blockExact ? 'exact' : 'verified',
      parsed,
      rawResult: result
    };
  }

  global.HKNavEngine = {
    version: ${JSON.stringify(version)},
    parseHKAddress,
    resolveSync,
    resolveAsync,
    learnCorrection,
    forgetCorrection,
    matchLearnedRule,
    loadLearnedRules,
    saveLearnedRules,
    resolveHKAddress,
    verifyBlockVariants,
    searchOfflineVerified,
    formatCanonicalName,
    generateBlockVariants,
    VERIFIED_BUILDINGS,
    HK_EN_TO_ZH,
    GMAPS_VERIFIED_BLOCK_STYLE
  };
})(typeof window !== 'undefined' ? window : globalThis);
`;

fs.writeFileSync(outFile, output, 'utf8');
console.log('Generated', outFile, 'version=' + version, 'bytes=' + Buffer.byteLength(output, 'utf8'));
