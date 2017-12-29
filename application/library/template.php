<?php
/**
 * Nagy Balint
 * 2017. 08. 17.
 */
 if (!defined('RESTRICTED')) {
     exit('No direct script access allowed!');
 }
class Template extends Loader
{
    public function __construct()
    {
        parent::__construct();
        $this->load = new Loader;
    }

    public function open($data = null)
    {
        $urlObj = $this->load->helper('url');

        $title = !empty($data['title']) ? $data['title'] : 'Alapertelmezett title';
        $meta = !empty($data['meta']) && is_array($data['meta']) ? $data['meta'] : null;
        $css = !empty($data['css']) && is_array($data['css']) ? $data['css'] : null;
        $js = !empty($data['js']) && is_array($data['js']) ? $data['js'] : null;

        echo '<html>' . "\n" . '<head>' . "\n" . '<title>' . $title . '</title>' . "\n\n";
        echo '<meta charset="utf-8" />' . "\n";
        echo '<meta name="viewport" content="width=device-width, initial-scale=1.0">' . "\n\n";

        echo '<!-- meta tags -->' . "\n";
        if ($meta) {
            foreach ($meta as $key => $value) {
                if (!is_array($value)) {
                    echo '<meta ' . $key . '="' . $value . '" />' . "\n";
                } else {
                    echo '<meta';
                    foreach ($value as $key => $val) {
                        echo ' ' . $key . '="' . $val . '"';
                    }
                    echo ' />' . "\n";
                }
            }
        }
        echo "\n\n";

        echo '<!-- favicon -->' . "\n";
        echo '<link rel="icon" href="' . $urlObj->base_url('assets/img/favicon.png') . '" type="image/x-icon" />' . "\n";

        echo '<!-- styles -->' . "\n";
        echo '<link rel="stylesheet" type="text/css" href="' . $urlObj->base_url('assets/css/bootstrap.min.css') . '"  />' . "\n";

        echo '<link rel="stylesheet" type="text/css" href="' . $urlObj->base_url('assets/css/custom.css?ver='.time()) . '"  />' . "\n\n"; //TODO remove timestamp

        echo '<link rel="stylesheet" type="text/css" href="' . $urlObj->base_url('assets/css/font-awesome.css') . '"  />' . "\n\n";
        echo '<link rel="stylesheet" type="text/css" href="' . $urlObj->base_url('assets/css/font-awesome.min.css') . '"  />' . "\n\n";
        echo '<link href="' . $urlObj->base_url('assets/css/bootstrap-toggle.min.css') . '" rel="stylesheet">' . "\n";

        if ($css) {
            foreach ($css as $key => $value) {
                echo '<link rel="stylesheet" type="text/css" href="' . $urlObj->base_url($value) . '" />' . "\n";
            }
        }
        echo "\n";

        echo '<!-- scripts -->' . "\n";
        echo '<script src="' . $urlObj->base_url('assets/js/jquery-3.2.1.min.js') . '"></script>' . "\n";
        echo '<script src="' . $urlObj->base_url('assets/js/jquery.cookie.min.js') . '"></script>' . "\n";
        echo '<script src="' . $urlObj->base_url('assets/js/bootstrap.min.js') . '"></script>' . "\n";
        //echo '<script src="' . $urlObj->base_url('assets/js/tether.min.js') . '"></script>' . "\n";
        echo '<script src="' . $urlObj->base_url('assets/js/bootstrap-toggle.min.js') . '"></script>' . "\n";
        echo '<script src="' . $urlObj->base_url('assets/js/clock.js?ver='.time()) . '"></script>' . "\n"; //TODO
        echo '<script src="' . $urlObj->base_url('assets/js/menu.js?ver='.time()) . '"></script>' . "\n"; //TODO
        if ($js) {
            foreach ($js as $key => $value) {
                echo '<script src="' . $urlObj->base_url($value) . '"></script>' . "\n";
            }
        }
        echo '</head>' . "\n\n" . '<body>' . "\n";
    }

    public function navigation($page = null)
    {
        $obj = $this->load->helper('global');
        $loggedin = $obj->LoggedIn();
        include(SITE_ROOT . 'view/navigation/navigation.php');
        return null;
    }

    public function footer()
    {
        echo '<footer>' . "\n";
        include(SITE_ROOT . 'view/footer.php');
        echo '</footer>' . "\n";
        return null;
    }

    public function close()
    {
        echo '</body>' . "\n" . '</html>' . "\n";
        return null;
    }
}
