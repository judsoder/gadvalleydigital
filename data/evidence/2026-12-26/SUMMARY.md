# Evidence ledger, 2026-12-26

186 quotes on 131 pages across 18 vendors, opened by `pipeline/evidence.mjs`. One file per vendor in this folder holds the record for each quote.

| Result | Quotes | Meaning |
|---|---|---|
| visible | 157 | the exact words are in the text a reader sees |
| collapsed | 14 | the exact words are on the page inside a closed or hidden section |
| plain | 14 | the exact words are in the page as fetched without a browser (the browser was refused, or it is a PDF) |
| near | 0 | the same letters with different spacing or capitals |
| missing | 0 | the page opened and the words are not on it, or the address is dead |
| unreadable | 1 | the page could not be read, so nothing is known |

## By vendor

| Vendor | Quotes | Found | Near | Missing | Unreadable |
|---|---|---|---|---|---|
| adobe-acrobat | 8 | 7 | 0 | 0 | 1 |
| asana | 10 | 10 | 0 | 0 | 0 |
| atlassian | 16 | 16 | 0 | 0 | 0 |
| box | 7 | 7 | 0 | 0 | 0 |
| canva | 6 | 6 | 0 | 0 | 0 |
| clickup | 8 | 8 | 0 | 0 | 0 |
| docusign | 9 | 9 | 0 | 0 | 0 |
| dropbox | 7 | 7 | 0 | 0 | 0 |
| figma | 11 | 11 | 0 | 0 | 0 |
| github-copilot | 12 | 12 | 0 | 0 | 0 |
| gong | 10 | 10 | 0 | 0 | 0 |
| hubspot | 13 | 13 | 0 | 0 | 0 |
| intercom | 12 | 12 | 0 | 0 | 0 |
| loom | 9 | 9 | 0 | 0 | 0 |
| miro | 9 | 9 | 0 | 0 | 0 |
| monday | 12 | 12 | 0 | 0 | 0 |
| otter | 9 | 9 | 0 | 0 | 0 |
| salesforce | 18 | 18 | 0 | 0 | 0 |

## Not found

| Vendor | Result | Flags | Quote | Address |
|---|---|---|---|---|
| adobe-acrobat | unreadable (HTTP 502) |  | For Adobe Acrobat’s generative AI features, we currently leverage Micr… | https://business.adobe.com/blog/adobe-acrobat-ai-assistant-enterprise-our-commitment-data-governance-security |

## Citation flags

- `landed_elsewhere`: 17
- `in_closed_section`: 14
- `locale_address`: 1

`locale_address`: the address is a translated copy, not the vendor's main page. `side_door_host`: a mirror, preview or third-party host. `joined_cells`: the quote joins separate table cells or list items. `landed_elsewhere`: the browser was sent to a different address. `in_closed_section`: a reader has to open a section to see the words. `help_center_has_no_record`: the vendor's help center does not know the cited article. `over_25_words` and `has_ellipsis` break the quote rules.

### Found, but flagged

| Vendor | Result | Flags | Quote | Address |
|---|---|---|---|---|
| adobe-acrobat | plain | landed_elsewhere | Adobe has disabled Azure OpenAI’s abuse monitoring service so that Mic… | https://www.adobe.com/dc-shared/assets/pdf/acrobat/business/gen-ai/adobe-acrobat-aiassistant-security-fact-sheet.pdf |
| asana | visible | landed_elsewhere | Neither Asana nor Asana’s AI partners use customer data to train AI mo… | https://help.asana.com/hc/en-us/articles/17035682875291-Asana-AI-features-and-admin-controls |
| asana | visible | landed_elsewhere | Asana’s AI partners configure their services to promptly delete input … | https://help.asana.com/hc/en-us/articles/17035682875291-Asana-AI-features-and-admin-controls |
| atlassian | collapsed | locale_address, landed_elsewhere, in_closed_section | Rovo Search, Studio, and Bookmarks features are always available and a… | https://www.atlassian.com/hu/trust/ai |
| atlassian | visible | landed_elsewhere | certain AI providers like OpenAI may process data in non-EU regions. | https://support.atlassian.com/organization-administration/docs/activate-rovo-ai-features |
| box | visible | landed_elsewhere | Enable for all managed users (Default) | https://support.box.com/hc/en-us/articles/22166647877011 |
| clickup | visible | landed_elsewhere | We don't allow third-party AI providers to store any of your data. | https://clickup.com/ai |
| github-copilot | visible | landed_elsewhere | Open-weight models and any models that require data retention are disa… | https://github.blog/changelog/2026-08-26-global-model-policy-generally-available |
| github-copilot | visible | landed_elsewhere | will be used to train and improve our AI models unless they opt out. | https://github.blog/news-insights/product-news/updates-to-github-copilot-interaction-data-usage-policy/ |
| gong | visible | landed_elsewhere | including through the utilization and optimization of Artificial Intel… | https://www.gong.io/privacy-policy |
| gong | visible | landed_elsewhere | Cloud services, language transcription, and application AI functionali… | https://www.gong.io/sub-processors/ |
| gong | visible | landed_elsewhere | USA, EU; and USA, EU, and global endpoints for application AI services | https://www.gong.io/sub-processors/ |
| hubspot | visible | landed_elsewhere | It is not possible to delete previously used data from trained models.… | https://knowledge.hubspot.com/account-management/hubspot-machine-learning-data |
| hubspot | visible | landed_elsewhere | Accounts with Sensitive Data turned on are automatically opted out of … | https://knowledge.hubspot.com/account-management/hubspot-machine-learning-data |
| intercom | visible | landed_elsewhere | Third-party AI providers are contractually barred from training on you… | https://www.intercom.com/en/security |
| monday | visible | landed_elsewhere | To clarify, regardless of whether your Admin(s) opts-out, such data wi… | https://monday.com/l/privacy/ai/ |
| salesforce | collapsed | landed_elsewhere, in_closed_section | Data Masking is disabled for agents. | https://help.tableau.com/current/online/en-us/tableau_next_setup_guide_enable_gen_ai.htm |
