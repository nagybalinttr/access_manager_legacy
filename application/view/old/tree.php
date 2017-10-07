<?php
    $peoples = isset($data['tree']) ? $data['tree'] : null;

		function gyerekrajzol($data)
		{

			for ($i=0; $i < count($data); $i++) {
				echo '<li>' . "\n";
					echo '<a href="#" data-toggle="popover" title="Popover title" data-content="Popover body content is set in this attribute." >' . "\n";
						echo '<div class="person" title="test">' . "\n";
							echo $data[$i]['name'] . "\n";
						echo '</div>' . "\n";
					echo '</a>' . "\n";

				if(is_array($data[$i]['childs'])){
					echo '<ul class="child">' . "\n";
					gyerekrajzol($data[$i]['childs']);
					echo '</ul>' . "\n";
				}

				echo '</li>' . "\n";
			}

		}

		function kirajzol($data)
		{
				$name = isset($data['name']) ? $data['name'] : null;
				$childs = isset($data['childs']) ? $data['childs'] : null;

					echo '<li><a>'.$name.'</a>' . "\n";

					if (is_array($childs)) {
						echo '<ul>' . "\n";
						echo gyerekrajzol($childs);
						echo '</ul>' . "\n";
					}

					echo '</li>' . "\n";
		}

		echo '<div id="#test" class="tree">' . "\n";
    echo '<ul>' . "\n";
    kirajzol($peoples);
    echo '</ul>' . "\n";
		echo '</div>' . "\n";
?>
