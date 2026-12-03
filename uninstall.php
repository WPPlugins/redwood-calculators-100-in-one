<?php
if (!defined('WP_UNINSTALL_PLUGIN')) { exit; }
delete_option('redwca1i_active_calculators');
delete_option('redwca1i_show_branding');
delete_option('redwca1i_currency');
delete_option('redwca1i_share_results');
delete_option('redwca1i_migration_complete');
