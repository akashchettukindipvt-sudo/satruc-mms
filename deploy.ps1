$env:SUPABASE_ACCESS_TOKEN='sbp_bf6fbcfec2193e39fb811f5161966c7a60c6d266'
npx supabase functions deploy send-email-notification --project-ref qtzjdfaaaxmimwwdydxc --use-api
npx supabase secrets set RESEND_API_KEY=re_J7MFyqWn_8tANvh8Q2pRoKnxpTn4v2NPb --project-ref qtzjdfaaaxmimwwdydxc
npx supabase secrets set STORE_EMAIL=stores@satrucindia.com --project-ref qtzjdfaaaxmimwwdydxc
