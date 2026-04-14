/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search-chemicals` command */
  export type SearchChemicals = ExtensionPreferences & {
  /** Title Max Length - Maximum number of characters shown before truncating a product title. */
  "titleMaxLength": string,
  /** Show Grade - Show reagent grade codes like EP, GR, or KP after pack size and price. */
  "showGrade": boolean,
  /** Show Catalog Number - Show Daejung Catalog#, Samchun product code, and Sigma SKU next to manufacturer. */
  "showCatalogNumber": boolean
}
  /** Preferences accessible in the `search-samchun` command */
  export type SearchSamchun = ExtensionPreferences & {
  /** Title Max Length - Maximum number of characters shown before truncating a product title. */
  "titleMaxLength": string,
  /** Show Grade - Show reagent grade codes like EP, GR, or KP after pack size and price. */
  "showGrade": boolean,
  /** Show Catalog Number - Show supplier catalog or product identifiers next to manufacturer. */
  "showCatalogNumber": boolean
}
  /** Preferences accessible in the `search-daejung` command */
  export type SearchDaejung = ExtensionPreferences & {
  /** Title Max Length - Maximum number of characters shown before truncating a product title. */
  "titleMaxLength": string,
  /** Show Grade - Show reagent grade codes like EP, GR, or KP after pack size and price. */
  "showGrade": boolean,
  /** Show Catalog Number - Show supplier catalog or product identifiers next to manufacturer. */
  "showCatalogNumber": boolean
}
  /** Preferences accessible in the `search-sigma` command */
  export type SearchSigma = ExtensionPreferences & {
  /** Title Max Length - Maximum number of characters shown before truncating a product title. */
  "titleMaxLength": string,
  /** Show Grade - Show reagent grade codes like EP, GR, or KP after pack size and price. */
  "showGrade": boolean,
  /** Show Catalog Number - Show supplier catalog or product identifiers next to manufacturer. */
  "showCatalogNumber": boolean
}
}

declare namespace Arguments {
  /** Arguments passed to the `search-chemicals` command */
  export type SearchChemicals = {}
  /** Arguments passed to the `search-samchun` command */
  export type SearchSamchun = {}
  /** Arguments passed to the `search-daejung` command */
  export type SearchDaejung = {}
  /** Arguments passed to the `search-sigma` command */
  export type SearchSigma = {}
}

