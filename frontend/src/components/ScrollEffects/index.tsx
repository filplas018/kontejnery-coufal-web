"use client";

import "lenis/dist/lenis.css";

import { ReactLenis } from "lenis/react";

import { useScrollMotion } from "./useScrollMotion";
import { useScrollReveal } from "./useScrollReveal";

// Plynulé scrollování (Lenis) a animace prvků při scrollu pro celý web.
// - Lenis vyhlazuje kolečko myši a skoky na kotvy na stejné stránce (#formular); dotykové posouvání
//   nechává nativní. Uživatelům s „omezit pohyb“ v systému vyhlazování sám vypne (respectReducedMotion).
// - Kotvy míří na začátek sekce pod pevnou hlavičkou (scroll-padding v globals.css, Lenis ho respektuje).
//   Při přechodu na jinou stránku se setrvačnost zastaví.

export function ScrollEffects() {
  useScrollReveal();
  useScrollMotion();
  return <ReactLenis root options={{ anchors: true, stopInertiaOnNavigate: true }} />;
}
