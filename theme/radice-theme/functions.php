<?php
/**
 * RADICE Theme Functions & Definitions
 */

if (!defined('ABSPATH')) {
    exit;
}

function radice_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    
    register_nav_menus(array(
        'primary' => __('Menu Principal', 'radice'),
        'footer'  => __('Menu Pied de page', 'radice'),
    ));
}
add_action('after_setup_theme', 'radice_setup');

function radice_enqueue_scripts() {
    // Fonts
    wp_enqueue_style('radice-google-fonts', 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Jost:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Tajawal:wght@300;400;500;700&display=swap', array(), null);

    // Style
    wp_enqueue_style('radice-style', get_template_directory_uri() . '/style.css', array(), '1.0.0');

    // JS Controller
    wp_enqueue_script('radice-main', get_template_directory_uri() . '/../../js/main.js', array(), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'radice_enqueue_scripts');
