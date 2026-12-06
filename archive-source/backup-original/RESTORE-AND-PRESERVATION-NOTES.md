# Restore and Preservation Notes

## Backup record
- Created: 2026-12-05
- Original production URL: https://nur-alam-analytics.github.io/
- Repository: https://github.com/nur-alam-analytics/nur-alam-analytics.github.io
- Source branch: main
- Source commit: 79d0197d6331f0ef23901ec193381f2238e8db49
- Source docs tree: be86e24be1be3df142e1116bf27dc04ab0ae3d42
- Backup destination: /backup-original/
- Files copied: 139
- Excluded: /preview/ because it is a separate design preview, not part of the original production homepage.

## Copy method
The backup duplicates the original `docs/` site tree under `docs/backup-original/`, preserving file contents and directory structure through the original Git blob objects. Relative paths therefore retain the same directory relationships.

No source production files were edited, renamed, deleted, or overwritten. No GitHub Pages configuration or domain settings were changed.

## Known path consideration
Some original pages use root-absolute asset references such as `/assets/favicon.svg`. Those references continue to resolve to the original site's root asset rather than the duplicated asset under `/backup-original/assets/`. This does not change the visible page content, but means the copy is not yet fully isolated from the original for that root-absolute reference. Review and path-isolation verification are required before treating the backup as completely independent.

## Restore
The production homepage remains at `docs/index.html` on `main`. The backup is additive and can be removed without restoring or changing the production homepage. For a full repository rollback, use the recorded source commit as the restore reference; do not reset the production branch without first checking subsequent commits.

## Copied files
- `404.html`
- `Photorealistic Archer’s Bullseye Sequence.gif`
- `a6eb21488e874c1c86b5830bbee63771.txt`
- `assets/Innovative_data_analytics_visual_concept_bdc98684_2K.jpg`
- `assets/acquisition-channel-contribution.svg`
- `assets/acquisition-economics.svg`
- `assets/analytics-systems-visual.svg`
- `assets/archer-benchmark.png`
- `assets/archer-hero.jpg`
- `assets/black-friday-cohorts.svg`
- `assets/catboost-customer-profitability.svg`
- `assets/causal-pricing-profit.svg`
- `assets/channel-profitability.svg`
- `assets/chatbot.css`
- `assets/chatbot.js`
- `assets/churn-early-warning.svg`
- `assets/churn-predictive-visual.svg`
- `assets/clv-model-validation.svg`
- `assets/customer-cost-to-serve.svg`
- `assets/customer-growth-visual.svg`
- `assets/customer-lifetime-profitability.svg`
- `assets/discount-dependency.svg`
- `assets/ecommerce-data-quality.svg`
- `assets/favicon.svg`
- `assets/fraud-predictive-visual.svg`
- `assets/geo-experiment-incrementality.svg`
- `assets/hero-data-workflow.mp4`
- `assets/industry-commerce.svg`
- `assets/industry-education.svg`
- `assets/industry-finance.svg`
- `assets/industry-healthcare.svg`
- `assets/industry-marketing.svg`
- `assets/industry-operations.svg`
- `assets/industry-research.svg`
- `assets/industry-saas.svg`
- `assets/inventory-availability.svg`
- `assets/lifecycle-experiment.svg`
- `assets/lightgbm-inventory-profit.svg`
- `assets/nur-a-alam-portrait.jpg`
- `assets/paid-media-incrementality.svg`
- `assets/post-purchase-price-drop-returns.svg`
- `assets/product-affinity.svg`
- `assets/professional-man-navy-suit-glasses.png`
- `assets/profit-based-retention-targeting.svg`
- `assets/repeat-purchase-benchmark.svg`
- `assets/retention-experiment-design.svg`
- `assets/retention-pattern-visual.svg`
- `assets/retention-playbook.svg`
- `assets/return-experience-retention.svg`
- `assets/returned-inventory-recovery.svg`
- `assets/returns-profitability.svg`
- `assets/rfm-activation.svg`
- `assets/rfm-segments.svg`
- `assets/second-purchase-timing.svg`
- `assets/subscription-cohort.svg`
- `assets/subscription-payment-recovery.svg`
- `assets/support-retention-signals.svg`
- `assets/unit-economics.svg`
- `assets/us-ecommerce-market-snapshot.svg`
- `assets/us-ecommerce-q3-2026.svg`
- `assets/visual-churn-retention.svg`
- `assets/visual-inventory-planning.svg`
- `assets/visual-retail-calendar.svg`
- `assets/visual-sentiment-topics.svg`
- `assets/xgboost-customer-churn.svg`
- `assets/xgboost-delivery-risk.svg`
- `assets/xgboost-return-risk.svg`
- `case-study.css`
- `case-study.js`
- `enterprise-refinement-20261204.css`
- `ibm-carbon.css`
- `index.html`
- `industry-logo-ribbon.svg`
- `insights/90-day-retention-playbook/index.html`
- `insights/acquisition-channel-contribution-margin/index.html`
- `insights/acquisition-channel-profitability-analysis/index.html`
- `insights/black-friday-cohort-analysis/index.html`
- `insights/cac-payback-customer-profitability/index.html`
- `insights/catboost-customer-lifetime-value-profitability/index.html`
- `insights/causal-machine-learning-price-promotion-profit/index.html`
- `insights/cohort-retention/index.html`
- `insights/customer-cost-to-serve-profitability/index.html`
- `insights/customer-lifetime-profitability-patterns/index.html`
- `insights/customer-lifetime-value-model-validation/index.html`
- `insights/discount-dependency-analysis/index.html`
- `insights/ecommerce-returns-profitability-analysis/index.html`
- `insights/ecommerce-sql-data-quality-checks/index.html`
- `insights/email-sms-incremental-revenue/index.html`
- `insights/geo-experiment-incrementality-guide/index.html`
- `insights/index.html`
- `insights/inventory-availability-demand-analysis/index.html`
- `insights/involuntary-churn-payment-recovery/index.html`
- `insights/lightgbm-demand-forecasting-inventory-profitability/index.html`
- `insights/ltv-cac/index.html`
- `insights/paid-media-incrementality-test/index.html`
- `insights/post-purchase-price-drop-returns/index.html`
- `insights/predict-churn-before-discounting/index.html`
- `insights/product-affinity-analysis-sql/index.html`
- `insights/profit-based-retention-campaign-targeting/index.html`
- `insights/repeat-purchase-benchmark-context/index.html`
- `insights/retention-experiment-holdout-design/index.html`
- `insights/return-experience-customer-retention/index.html`
- `insights/returned-inventory-recovery-value/index.html`
- `insights/rfm-segmentation/index.html`
- `insights/rfm-to-klaviyo-segments/index.html`
- `insights/subscription-cohort-retention-analysis/index.html`
- `insights/support-signals-customer-retention/index.html`
- `insights/time-to-second-purchase-analysis/index.html`
- `insights/xgboost-customer-churn-prediction/index.html`
- `insights/xgboost-ecommerce-delivery-delay-risk/index.html`
- `insights/xgboost-ecommerce-return-risk/index.html`
- `project-gallery.css`
- `projects/customer-churn-clv/churn-model-results.svg`
- `projects/customer-churn-clv/index.html`
- `projects/customer-sentiment/index.html`
- `projects/enterprise-sql-analytics/index.html`
- `projects/fraud-detection/index.html`
- `projects/index.html`
- `projects/retail-sales-forecasting/index.html`
- `projects/stocksense-demand-planning/index.html`
- `resources/ecommerce-monthly-review-template.csv`
- `resources/index.html`
- `robots.txt`
- `script.js`
- `services/business-intelligence-sql-analytics/index.html`
- `services/customer-acquisition-attribution-analytics/index.html`
- `services/customer-analytics-segmentation/index.html`
- `services/customer-churn-prediction-retention/index.html`
- `services/customer-feedback-sentiment-analytics/index.html`
- `services/customer-lifetime-value-analytics/index.html`
- `services/demand-forecasting-inventory-planning/index.html`
- `services/ecommerce-customer-retention/index.html`
- `services/marketing-analytics-commercial-performance/index.html`
- `services/product-pricing-promotion-profitability/index.html`
- `sitemap.xml`
- `styles.css`
- `tools/channel-profitability/index.html`
- `tools/customer-profitability/index.html`
- `tools/retention-opportunity/index.html`

## Verification status
- Repository tree and source commit inspected.
- Backup files staged as an additive directory only.
- Desktop, mobile, tablet, browser-console, and live URL visual comparison: pending.
- Backup deployment and exact URL availability: pending.
- Production homepage unchanged in this backup change: expected by tree construction; confirm in PR diff before merge.
