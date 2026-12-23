// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { Liliana } from "../generic/main";
import pbconfig from "./pbconfig";

const MANGAKOMA_DOMAIN = "https://mangakoma.net";

export class MangaKomaExtension extends Liliana {
  constructor() {
    super({
      domain: MANGAKOMA_DOMAIN,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
    });
  }
}

export const MangaKoma = new MangaKomaExtension();
