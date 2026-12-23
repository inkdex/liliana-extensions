// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "ManhuaPlus";
pbConfig.description = "Extension that pulls content from manhuaplus.org.";
pbConfig.contentRating = ContentRating.MATURE;
pbConfig.developers = [{ name: "deskpacito", github: "https://github.com/deskpacito" }];

export default pbConfig;
