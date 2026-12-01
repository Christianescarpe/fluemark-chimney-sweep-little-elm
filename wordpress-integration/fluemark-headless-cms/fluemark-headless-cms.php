<?php
/**
 * Plugin Name: Fluemark Headless CMS Bridge (Little Elm, TX)
 * Description: Makes every page, service, heading, paragraph, image, ALT tag, FAQ, navigation menu, CTA button, contact detail, SEO meta tag, Open Graph tag, and Schema field editable in WordPress Admin for the Fluemark Chimney Sweep Little Elm Next.js website.
 * Version: 1.0.0
 * Author: Fluemark Web Engineering
 * Text Domain: fluemark-cms
 */

if (!defined('ABSPATH')) {
    exit;
}

class Fluemark_Headless_CMS {
    const OPTION_KEY = 'fluemark_site_settings';

    public function __construct() {
        add_action('init', [$this, 'register_post_types_and_menus']);
        add_action('admin_menu', [$this, 'register_admin_pages']);
        add_action('admin_init', [$this, 'register_settings']);
        add_action('add_meta_boxes', [$this, 'register_meta_boxes']);
        add_action('save_post', [$this, 'save_meta_boxes'], 10, 2);
        add_action('save_post', [$this, 'trigger_nextjs_revalidation'], 20, 2);
        add_action('wp_update_nav_menu', [$this, 'trigger_menu_revalidation']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
    }

    public function register_post_types_and_menus() {
        register_post_type('fluemark_service', [
            'labels' => [
                'name' => 'Chimney Services',
                'singular_name' => 'Chimney Service',
                'add_new_item' => 'Add New Chimney Service',
                'edit_item' => 'Edit Chimney Service Page',
            ],
            'public' => true,
            'show_in_rest' => true,
            'menu_icon' => 'dashicons-hammer',
            'supports' => ['title', 'editor', 'thumbnail', 'excerpt', 'page-attributes'],
            'has_archive' => false,
            'rewrite' => ['slug' => 'service'],
        ]);

        register_post_type('fluemark_location', [
            'labels' => [
                'name' => 'Service Locations',
                'singular_name' => 'Service Location',
                'add_new_item' => 'Add New Location Page',
                'edit_item' => 'Edit Location Page',
            ],
            'public' => true,
            'show_in_rest' => true,
            'menu_icon' => 'dashicons-location-alt',
            'supports' => ['title', 'editor', 'thumbnail', 'excerpt', 'page-attributes'],
            'has_archive' => false,
            'rewrite' => ['slug' => 'location'],
        ]);

        register_post_type('fluemark_lead', [
            'labels' => [
                'name' => 'Estimate Leads',
                'singular_name' => 'Estimate Lead',
            ],
            'public' => false,
            'show_ui' => true,
            'menu_icon' => 'dashicons-email-alt',
            'supports' => ['title', 'editor', 'custom-fields'],
        ]);

        register_nav_menus([
            'fluemark_primary' => 'Fluemark Primary Header Menu',
            'fluemark_footer' => 'Fluemark Footer Menu',
        ]);
    }

    public function register_admin_pages() {
        add_menu_page(
            'Fluemark Site & SEO Settings',
            'Fluemark CMS',
            'manage_options',
            'fluemark-settings',
            [$this, 'render_settings_page'],
            'dashicons-admin-home',
            3
        );
    }

    public function register_settings() {
        register_setting('fluemark_settings_group', self::OPTION_KEY, [
            'sanitize_callback' => [$this, 'sanitize_settings'],
        ]);
    }

    public function sanitize_settings($input) {
        $clean = [];
        $text_fields = [
            'businessName', 'primaryCity', 'county', 'stateAbbr', 'siteUrl',
            'phoneDisplay', 'phoneHref', 'emailDisplay', 'businessHours',
            'logoLightSrc', 'logoLightAlt', 'logoDarkSrc', 'logoDarkAlt',
            'primaryCtaLabel', 'callNowLabel', 'serviceAreaSummary',
            'copyrightNotice', 'revalidateUrl', 'revalidateSecret'
        ];
        foreach ($text_fields as $field) {
            $clean[$field] = isset($input[$field]) ? sanitize_text_field($input[$field]) : '';
        }
        $clean['footerAbout'] = isset($input['footerAbout']) ? sanitize_textarea_field($input['footerAbout']) : '';
        $clean['isPhoneVerified'] = !empty($input['isPhoneVerified']);
        $clean['isEmailVerified'] = !empty($input['isEmailVerified']);

        $this->send_revalidation('/');
        return $clean;
    }

    public function render_settings_page() {
        if (!current_user_can('manage_options')) {
            return;
        }

        if (isset($_POST['fluemark_import_seed']) && check_admin_referer('fluemark_seed_import')) {
            $imported = $this->import_seed_content();
            echo '<div class="notice notice-success"><p>Imported ' . esc_html($imported) . ' Fluemark pages and chimney services into WordPress Admin.</p></div>';
        }

        $opts = get_option(self::OPTION_KEY, []);
        ?>
        <div class="wrap">
            <h1>Fluemark Chimney Sweep Little Elm — Site, Contact &amp; Headless Settings</h1>
            <p>Update global business contact details, CTA button labels, logos, footer text, and Next.js instant revalidation settings below.</p>

            <form method="post" action="options.php">
                <?php settings_fields('fluemark_settings_group'); ?>
                <table class="form-table" role="presentation">
                    <tr>
                        <th scope="row"><label>Business Name</label></th>
                        <td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[businessName]" value="<?php echo esc_attr($opts['businessName'] ?? 'Fluemark Chimney Sweep Little Elm'); ?>" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Phone Number (Display)</label></th>
                        <td>
                            <input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[phoneDisplay]" value="<?php echo esc_attr($opts['phoneDisplay'] ?? '(469) 916-8671'); ?>" />
                            <label style="margin-left:12px;">
                                <input type="checkbox" name="<?php echo esc_attr(self::OPTION_KEY); ?>[isPhoneVerified]" value="1" <?php checked($opts['isPhoneVerified'] ?? true); ?> />
                                Verified (Include in Google LocalBusiness JSON-LD)
                            </label>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Phone Link (tel: URI)</label></th>
                        <td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[phoneHref]" value="<?php echo esc_attr($opts['phoneHref'] ?? 'tel:+14699168671'); ?>" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Business Email</label></th>
                        <td>
                            <input type="email" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[emailDisplay]" value="<?php echo esc_attr($opts['emailDisplay'] ?? ''); ?>" placeholder="service@fluemarkchimneylittleelm.com" />
                            <label style="margin-left:12px;">
                                <input type="checkbox" name="<?php echo esc_attr(self::OPTION_KEY); ?>[isEmailVerified]" value="1" <?php checked(!empty($opts['isEmailVerified'])); ?> />
                                Verified (Include in JSON-LD)
                            </label>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Business Hours</label></th>
                        <td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[businessHours]" value="<?php echo esc_attr($opts['businessHours'] ?? 'Monday – Saturday: By Scheduled Appointment'); ?>" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Header Logo URL &amp; ALT</label></th>
                        <td>
                            <input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[logoLightSrc]" value="<?php echo esc_attr($opts['logoLightSrc'] ?? '/images/fluemark-logo.webp'); ?>" placeholder="Logo URL or /images/ path" />
                            <input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[logoLightAlt]" value="<?php echo esc_attr($opts['logoLightAlt'] ?? 'Fluemark Chimney Sweep Little Elm Official Logo'); ?>" placeholder="Logo ALT attribute" />
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Primary CTA Button Text</label></th>
                        <td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[primaryCtaLabel]" value="<?php echo esc_attr($opts['primaryCtaLabel'] ?? 'Request a Free Estimate'); ?>" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Call Button Text</label></th>
                        <td><input type="text" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[callNowLabel]" value="<?php echo esc_attr($opts['callNowLabel'] ?? 'Call Now'); ?>" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Footer Description</label></th>
                        <td><textarea class="large-text" rows="3" name="<?php echo esc_attr(self::OPTION_KEY); ?>[footerAbout]"><?php echo esc_textarea($opts['footerAbout'] ?? ''); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Next.js Revalidate Endpoint</label></th>
                        <td><input type="url" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[revalidateUrl]" value="<?php echo esc_attr($opts['revalidateUrl'] ?? ''); ?>" placeholder="https://www.fluemarkchimneylittleelm.com/api/revalidate" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label>Revalidate Secret</label></th>
                        <td><input type="password" class="regular-text" name="<?php echo esc_attr(self::OPTION_KEY); ?>[revalidateSecret]" value="<?php echo esc_attr($opts['revalidateSecret'] ?? ''); ?>" /></td>
                    </tr>
                </table>
                <?php submit_button('Save Fluemark Settings'); ?>
            </form>

            <hr />
            <h2>1-Click Starter Content Seeder</h2>
            <p>Populate WordPress Admin with all 12 Little Elm Chimney Service pages and 8 Main pages from <code>fluemark-cms-seed.json</code> so editors can customize any text, FAQ, image, or SEO field immediately.</p>
            <form method="post">
                <?php wp_nonce_field('fluemark_seed_import'); ?>
                <input type="submit" name="fluemark_import_seed" class="button button-secondary" value="Import Default Fluemark Pages &amp; Services" />
            </form>
        </div>
        <?php
    }

    public function register_meta_boxes() {
        $screens = ['page', 'fluemark_service', 'fluemark_location'];
        foreach ($screens as $screen) {
            add_meta_box(
                'fluemark_seo_meta',
                'SEO, Open Graph & Structured Schema Fields',
                [$this, 'render_seo_meta_box'],
                $screen,
                'normal',
                'high'
            );
            add_meta_box(
                'fluemark_structured_blocks',
                'Structured Page Content, Hero Image ALT & FAQs (JSON CMS Payload)',
                [$this, 'render_structured_meta_box'],
                $screen,
                'normal',
                'default'
            );
        }
    }

    public function render_seo_meta_box($post) {
        wp_nonce_field('fluemark_save_meta', 'fluemark_meta_nonce');
        $seo_title = get_post_meta($post->ID, '_fluemark_seo_title', true);
        $meta_desc = get_post_meta($post->ID, '_fluemark_meta_description', true);
        $og_title = get_post_meta($post->ID, '_fluemark_og_title', true);
        $og_desc = get_post_meta($post->ID, '_fluemark_og_description', true);
        $og_image = get_post_meta($post->ID, '_fluemark_og_image', true);
        $schema_type = get_post_meta($post->ID, '_fluemark_schema_service_type', true);
        ?>
        <p><label><strong>SEO Title:</strong></label><br />
        <input type="text" class="large-text" name="fluemark_seo_title" value="<?php echo esc_attr($seo_title); ?>" /></p>
        <p><label><strong>Meta Description:</strong></label><br />
        <textarea class="large-text" rows="2" name="fluemark_meta_description"><?php echo esc_textarea($meta_desc); ?></textarea></p>
        <p><label><strong>Open Graph Title (optional override):</strong></label><br />
        <input type="text" class="large-text" name="fluemark_og_title" value="<?php echo esc_attr($og_title); ?>" /></p>
        <p><label><strong>Open Graph Description (optional override):</strong></label><br />
        <textarea class="large-text" rows="2" name="fluemark_og_description"><?php echo esc_textarea($og_desc); ?></textarea></p>
        <p><label><strong>Open Graph Image URL:</strong></label><br />
        <input type="text" class="large-text" name="fluemark_og_image" value="<?php echo esc_attr($og_image); ?>" /></p>
        <?php if ($post->post_type === 'fluemark_service') : ?>
            <p><label><strong>Schema.org Service Type:</strong></label><br />
            <input type="text" class="regular-text" name="fluemark_schema_service_type" value="<?php echo esc_attr($schema_type); ?>" placeholder="Chimney Sweep Service" /></p>
        <?php endif;
    }

    public function render_structured_meta_box($post) {
        $h1 = get_post_meta($post->ID, '_fluemark_h1', true);
        $hero_sub = get_post_meta($post->ID, '_fluemark_hero_subtitle', true);
        $hero_img = get_post_meta($post->ID, '_fluemark_hero_image_src', true);
        $hero_alt = get_post_meta($post->ID, '_fluemark_hero_image_alt', true);
        $payload = get_post_meta($post->ID, '_fluemark_json_payload', true);
        ?>
        <p><label><strong>Primary H1 Heading:</strong></label><br />
        <input type="text" class="large-text" name="fluemark_h1" value="<?php echo esc_attr($h1); ?>" /></p>
        <p><label><strong>Hero Supporting Text / Subtitle:</strong></label><br />
        <textarea class="large-text" rows="2" name="fluemark_hero_subtitle"><?php echo esc_textarea($hero_sub); ?></textarea></p>
        <p><label><strong>Hero Image URL / Path:</strong></label><br />
        <input type="text" class="large-text" name="fluemark_hero_image_src" value="<?php echo esc_attr($hero_img); ?>" /></p>
        <p><label><strong>Hero Image ALT Attribute:</strong></label><br />
        <input type="text" class="large-text" name="fluemark_hero_image_alt" value="<?php echo esc_attr($hero_alt); ?>" /></p>
        <p><label><strong>Page Sections, FAQs, Process Steps &amp; CTAs (Structured JSON):</strong></label><br />
        <textarea class="large-text code" rows="14" name="fluemark_json_payload"><?php echo esc_textarea($payload); ?></textarea></p>
        <?php
    }

    public function save_meta_boxes($post_id, $post) {
        if (!isset($_POST['fluemark_meta_nonce']) || !wp_verify_nonce($_POST['fluemark_meta_nonce'], 'fluemark_save_meta')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
            return;
        }
        if (!current_user_can('edit_post', $post_id)) {
            return;
        }

        $map = [
            'fluemark_seo_title' => '_fluemark_seo_title',
            'fluemark_meta_description' => '_fluemark_meta_description',
            'fluemark_og_title' => '_fluemark_og_title',
            'fluemark_og_description' => '_fluemark_og_description',
            'fluemark_og_image' => '_fluemark_og_image',
            'fluemark_schema_service_type' => '_fluemark_schema_service_type',
            'fluemark_h1' => '_fluemark_h1',
            'fluemark_hero_subtitle' => '_fluemark_hero_subtitle',
            'fluemark_hero_image_src' => '_fluemark_hero_image_src',
            'fluemark_hero_image_alt' => '_fluemark_hero_image_alt',
        ];

        foreach ($map as $form_key => $meta_key) {
            if (isset($_POST[$form_key])) {
                update_post_meta($post_id, $meta_key, sanitize_textarea_field(wp_unslash($_POST[$form_key])));
            }
        }

        if (isset($_POST['fluemark_json_payload'])) {
            $raw_json = wp_unslash($_POST['fluemark_json_payload']);
            $decoded = json_decode($raw_json, true);
            if ($decoded !== null || trim($raw_json) === '') {
                update_post_meta($post_id, '_fluemark_json_payload', $raw_json);
            }
        }
    }

    public function register_rest_routes() {
        register_rest_route('fluemark/v1', '/settings', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_settings'],
        ]);

        register_rest_route('fluemark/v1', '/services', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_services'],
        ]);

        register_rest_route('fluemark/v1', '/services/(?P<slug>[a-z0-9-]+)', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_single_service'],
        ]);

        register_rest_route('fluemark/v1', '/locations', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_locations'],
        ]);

        register_rest_route('fluemark/v1', '/locations/(?P<slug>[a-z0-9-]+)', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_single_location'],
        ]);

        register_rest_route('fluemark/v1', '/pages/(?P<slug>[a-z0-9-]+)', [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_get_page'],
        ]);

        register_rest_route('fluemark/v1', '/leads', [
            'methods' => 'POST',
            'permission_callback' => '__return_true',
            'callback' => [$this, 'rest_receive_lead'],
        ]);
    }

    public function rest_get_settings() {
        $opts = get_option(self::OPTION_KEY, []);
        $response = [];
        if (!empty($opts['businessName'])) $response['businessName'] = $opts['businessName'];
        if (!empty($opts['phoneDisplay'])) {
            $response['phoneDisplay'] = $opts['phoneDisplay'];
            $response['isPhoneVerified'] = !empty($opts['isPhoneVerified']);
        }
        if (!empty($opts['phoneHref'])) $response['phoneHref'] = $opts['phoneHref'];
        if (!empty($opts['emailDisplay'])) {
            $response['emailDisplay'] = $opts['emailDisplay'];
            $response['emailHref'] = 'mailto:' . $opts['emailDisplay'];
            $response['isEmailVerified'] = !empty($opts['isEmailVerified']);
        }
        if (!empty($opts['businessHours'])) $response['businessHours'] = $opts['businessHours'];
        if (!empty($opts['primaryCtaLabel'])) $response['primaryCtaLabel'] = $opts['primaryCtaLabel'];
        if (!empty($opts['callNowLabel'])) $response['callNowLabel'] = $opts['callNowLabel'];
        if (!empty($opts['footerAbout'])) $response['footerAbout'] = $opts['footerAbout'];
        if (!empty($opts['logoLightSrc'])) {
            $response['logoLight'] = [
                'src' => $opts['logoLightSrc'],
                'alt' => $opts['logoLightAlt'] ?? 'Fluemark Chimney Sweep Little Elm Official Logo',
                'width' => 248,
                'height' => 52,
            ];
        }
        return rest_ensure_response($response);
    }

    private function format_post_payload($post) {
        $json = get_post_meta($post->ID, '_fluemark_json_payload', true);
        $data = $json ? json_decode($json, true) : [];
        if (!is_array($data)) $data = [];

        $h1 = get_post_meta($post->ID, '_fluemark_h1', true);
        $hero_sub = get_post_meta($post->ID, '_fluemark_hero_subtitle', true);
        $hero_src = get_post_meta($post->ID, '_fluemark_hero_image_src', true);
        $hero_alt = get_post_meta($post->ID, '_fluemark_hero_image_alt', true);
        $seo_title = get_post_meta($post->ID, '_fluemark_seo_title', true);
        $meta_desc = get_post_meta($post->ID, '_fluemark_meta_description', true);
        $og_title = get_post_meta($post->ID, '_fluemark_og_title', true);
        $og_desc = get_post_meta($post->ID, '_fluemark_og_description', true);
        $og_img = get_post_meta($post->ID, '_fluemark_og_image', true);
        $schema_type = get_post_meta($post->ID, '_fluemark_schema_service_type', true);

        if ($h1) $data['h1'] = $h1;
        if ($hero_sub) $data['heroSubtitle'] = $hero_sub;
        if ($hero_src || $hero_alt) {
            $data['heroImage'] = array_merge($data['heroImage'] ?? ['width' => 1280, 'height' => 720], array_filter([
                'src' => $hero_src,
                'alt' => $hero_alt,
            ]));
        }
        if ($schema_type) $data['schemaServiceType'] = $schema_type;
        $data['seo'] = array_merge($data['seo'] ?? [], array_filter([
            'title' => $seo_title,
            'description' => $meta_desc,
            'ogTitle' => $og_title,
            'ogDescription' => $og_desc,
            'ogImage' => $og_img,
        ]));
        $data['slug'] = $post->post_name;

        return $data;
    }

    public function rest_get_services() {
        $posts = get_posts([
            'post_type' => 'fluemark_service',
            'post_status' => 'publish',
            'posts_per_page' => 50,
            'orderby' => 'menu_order',
            'order' => 'ASC',
        ]);
        $items = [];
        foreach ($posts as $p) {
            $items[] = $this->format_post_payload($p);
        }
        return rest_ensure_response($items);
    }

    public function rest_get_single_service($request) {
        $slug = sanitize_title($request['slug']);
        $posts = get_posts([
            'name' => $slug,
            'post_type' => 'fluemark_service',
            'post_status' => 'publish',
            'posts_per_page' => 1,
        ]);
        if (empty($posts)) {
            return new WP_Error('not_found', 'Service not found', ['status' => 404]);
        }
        return rest_ensure_response($this->format_post_payload($posts[0]));
    }

    public function rest_get_locations() {
        $posts = get_posts([
            'post_type' => 'fluemark_location',
            'post_status' => 'publish',
            'posts_per_page' => 50,
            'orderby' => 'menu_order',
            'order' => 'ASC',
        ]);
        $items = [];
        foreach ($posts as $p) {
            $items[] = $this->format_post_payload($p);
        }
        return rest_ensure_response($items);
    }

    public function rest_get_single_location($request) {
        $slug = sanitize_title($request['slug']);
        $posts = get_posts([
            'name' => $slug,
            'post_type' => 'fluemark_location',
            'post_status' => 'publish',
            'posts_per_page' => 1,
        ]);
        if (empty($posts)) {
            return new WP_Error('not_found', 'Location not found', ['status' => 404]);
        }
        return rest_ensure_response($this->format_post_payload($posts[0]));
    }

    public function rest_get_page($request) {
        $slug = sanitize_title($request['slug']);
        $posts = get_posts([
            'name' => $slug,
            'post_type' => 'page',
            'post_status' => 'publish',
            'posts_per_page' => 1,
        ]);
        if (empty($posts)) {
            return new WP_Error('not_found', 'Page not found', ['status' => 404]);
        }
        return rest_ensure_response($this->format_post_payload($posts[0]));
    }

    public function rest_receive_lead($request) {
        $params = $request->get_json_params();
        $name = sanitize_text_field($params['fullName'] ?? 'Website Inquiry');
        $service = sanitize_text_field($params['serviceNeeded'] ?? 'Chimney Service');
        $post_id = wp_insert_post([
            'post_type' => 'fluemark_lead',
            'post_status' => 'publish',
            'post_title' => sprintf('%s — %s', $name, $service),
            'post_content' => wp_kses_post(wp_json_encode($params, JSON_PRETTY_PRINT)),
        ]);
        return rest_ensure_response(['ok' => true, 'leadPostId' => $post_id]);
    }

    public function trigger_nextjs_revalidation($post_id, $post) {
        if (wp_is_post_revision($post_id) || $post->post_status !== 'publish') {
            return;
        }
        $path = $post->post_type === 'fluemark_service' ? '/' . $post->post_name : ($post->post_name === 'home' ? '/' : '/' . $post->post_name);
        $this->send_revalidation($path);
    }

    public function trigger_menu_revalidation() {
        $this->send_revalidation('/');
    }

    private function send_revalidation($path) {
        $opts = get_option(self::OPTION_KEY, []);
        if (empty($opts['revalidateUrl'])) {
            return;
        }
        wp_remote_post($opts['revalidateUrl'], [
            'timeout' => 5,
            'headers' => ['Content-Type' => 'application/json'],
            'body' => wp_json_encode([
                'secret' => $opts['revalidateSecret'] ?? '',
                'path' => $path,
            ]),
        ]);
    }

    private function import_seed_content() {
        $seed_file = plugin_dir_path(__FILE__) . 'fluemark-cms-seed.json';
        if (!file_exists($seed_file)) {
            return 0;
        }
        $seed = json_decode(file_get_contents($seed_file), true);
        if (!is_array($seed)) {
            return 0;
        }
        $count = 0;

        if (!empty($seed['services']) && is_array($seed['services'])) {
            foreach ($seed['services'] as $idx => $svc) {
                $existing = get_page_by_path($svc['slug'], OBJECT, 'fluemark_service');
                $post_id = wp_insert_post([
                    'ID' => $existing ? $existing->ID : 0,
                    'post_type' => 'fluemark_service',
                    'post_status' => 'publish',
                    'post_name' => $svc['slug'],
                    'post_title' => $svc['serviceName'],
                    'post_excerpt' => $svc['cardSummary'] ?? '',
                    'menu_order' => $idx,
                ]);
                if ($post_id && !is_wp_error($post_id)) {
                    update_post_meta($post_id, '_fluemark_h1', $svc['h1'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_subtitle', $svc['heroSubtitle'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_image_src', $svc['heroImage']['src'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_image_alt', $svc['heroImage']['alt'] ?? '');
                    update_post_meta($post_id, '_fluemark_seo_title', $svc['seo']['title'] ?? '');
                    update_post_meta($post_id, '_fluemark_meta_description', $svc['seo']['description'] ?? '');
                    update_post_meta($post_id, '_fluemark_schema_service_type', $svc['schemaServiceType'] ?? '');
                    update_post_meta($post_id, '_fluemark_json_payload', wp_json_encode($svc, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
                    $count++;
                }
            }
        }

        if (!empty($seed['locations']) && is_array($seed['locations'])) {
            foreach ($seed['locations'] as $idx => $loc) {
                $existing = get_page_by_path($loc['slug'], OBJECT, 'fluemark_location');
                $post_id = wp_insert_post([
                    'ID' => $existing ? $existing->ID : 0,
                    'post_type' => 'fluemark_location',
                    'post_status' => 'publish',
                    'post_name' => $loc['slug'],
                    'post_title' => $loc['cityName'],
                    'menu_order' => $idx,
                ]);
                if ($post_id && !is_wp_error($post_id)) {
                    update_post_meta($post_id, '_fluemark_h1', $loc['h1'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_subtitle', $loc['heroSubtitle'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_image_src', $loc['heroImage']['src'] ?? '');
                    update_post_meta($post_id, '_fluemark_hero_image_alt', $loc['heroImage']['alt'] ?? '');
                    update_post_meta($post_id, '_fluemark_seo_title', $loc['seo']['title'] ?? '');
                    update_post_meta($post_id, '_fluemark_meta_description', $loc['seo']['description'] ?? '');
                    update_post_meta($post_id, '_fluemark_json_payload', wp_json_encode($loc, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
                    $count++;
                }
            }
        }

        if (!empty($seed['pages']) && is_array($seed['pages'])) {
            foreach ($seed['pages'] as $slug => $pg) {
                $existing = get_page_by_path($slug, OBJECT, 'page');
                $post_id = wp_insert_post([
                    'ID' => $existing ? $existing->ID : 0,
                    'post_type' => 'page',
                    'post_status' => 'publish',
                    'post_name' => $slug,
                    'post_title' => $pg['h1'] ?? ($pg['hero']['h1'] ?? ucfirst($slug)),
                ]);
                if ($post_id && !is_wp_error($post_id)) {
                    update_post_meta($post_id, '_fluemark_h1', $pg['h1'] ?? ($pg['hero']['h1'] ?? ''));
                    update_post_meta($post_id, '_fluemark_seo_title', $pg['seo']['title'] ?? '');
                    update_post_meta($post_id, '_fluemark_meta_description', $pg['seo']['description'] ?? '');
                    update_post_meta($post_id, '_fluemark_json_payload', wp_json_encode($pg, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
                    $count++;
                }
            }
        }

        return $count;
    }
}

new Fluemark_Headless_CMS();
