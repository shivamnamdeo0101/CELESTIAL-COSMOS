import * as Astronomy from "astronomy-engine";
import * as THREE from "three";
import { mountAstrologyEngine as mountEngine } from "./astrology-engine.js";

export function mountAstrologyEngine(options) {
  if (window.__celestialCosmosMounted) return;

  window.Astronomy = Astronomy;
  window.THREE = THREE;
  window.__celestialCosmosMounted = true;

  try {
    mountEngine(options);
  } catch (error) {
    delete window.__celestialCosmosMounted;
    throw error;
  }
}
