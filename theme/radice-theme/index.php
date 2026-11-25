<?php
/**
 * Main Template fallback
 */
get_header(); ?>
<main id="main-content" class="container" style="padding: 140px 0 80px;">
  <h1><?php the_title(); ?></h1>
  <?php if (have_posts()) : while (have_posts()) : the_post();
    the_content();
  endwhile; endif; ?>
</main>
<?php get_footer(); ?>
