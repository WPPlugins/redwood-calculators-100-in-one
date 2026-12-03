<?php
if (!defined('ABSPATH')) { exit; }
// Keep only the elements and attributes emitted by the calculator renderer.
// A generic wp_kses_post() call would remove interactive input/select elements.
$redwca1i_allowed_html = array(
    'section' => array('class'=>true, 'aria-label'=>true, 'data-layout'=>true, 'data-share'=>true, 'data-brand'=>true, 'data-calculator'=>true, 'data-type'=>true, 'data-currency'=>true, 'data-symbol'=>true),
    'div' => array('class'=>true, 'aria-live'=>true, 'role'=>true, 'hidden'=>true),
    'span' => array('class'=>true),
    'h3' => array(),
    'p' => array('class'=>true),
    'label' => array('class'=>true),
    'input' => array('type'=>true, 'inputmode'=>true, 'data-field'=>true, 'value'=>true, 'min'=>true, 'max'=>true, 'step'=>true, 'required'=>true),
    'select' => array('data-field'=>true),
    'option' => array('value'=>true, 'selected'=>true),
    'button' => array('class'=>true, 'type'=>true),
    'img' => array('src'=>true, 'width'=>true, 'height'=>true, 'alt'=>true),
    'a' => array('href'=>true, 'target'=>true, 'rel'=>true),
);
$redwca1i_calculator_id = isset($attributes['id']) && is_string($attributes['id']) ? sanitize_key($attributes['id']) : 'emi';
echo wp_kses(redwca1i_render_calculator($redwca1i_calculator_id), $redwca1i_allowed_html);
