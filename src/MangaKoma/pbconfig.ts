// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MangaKoma";
pbConfig.description = "Extension that pulls content from mangakoma.net.";
pbConfig.language = "ja";
pbConfig.contentRating = ContentRating.MATURE;
pbConfig.developers = [{ name: "deskpacito", github: "https://github.com/deskpacito" }];

export default pbConfig;
