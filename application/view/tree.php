<div class="tree">
	<ul>
		<li>
			<a data-toggle="tooltip" data-placement="bottom" title="Tooltip on bottom" href="#">Szulo</a>
			<ul>
				<li>
					<div data-toggle="tooltip" data-placement="bottom" title="Tooltip on bottom">
							<a href="#" data-toggle="popover" title="Popover title" data-content="Popover body content is set in this attribute.">Gyerek</a>
					</div>
					<ul>
						<li>
							<a href="#">Unoka</a>
						</li>
					</ul>
				</li>
				<li>
					<a href="#">Gyerek</a>
					<ul>
						<li><a href="#">Unoka</a></li>
						<li>
							<a href="#">Unoka</a>
							<ul>
								<li>
									<a href="#">Dédunoka</a>
								</li>
								<li>
									<a href="#">Dédunoka</a>
								</li>
								<li>
									<a href="#">Dédunoka</a>
								</li>
							</ul>
						</li>
						<li><a href="#">Unoka</a></li>
					</ul>
				</li>
			</ul>
		</li>
	</ul>
</div>


<!-- Button trigger modal -->
<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#exampleModalLong">
  Launch demo modal
</button>

<!-- Modal -->
<div class="modal fade" id="exampleModalLong" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLongTitle">Modal title</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
			<div class="modal-body">
			  <h5>Popover in a modal</h5>
			  <p>This <a href="#" role="button" class="btn btn-secondary popover-test" data-toggle="popover" title="Popover title" data-content="Popover body content is set in this attribute.">button</a> triggers a popover on click.</p>
			  <hr>
			  <h5>Tooltips in a modal</h5>
			  <p><a href="#" class="tooltip-test" title="Tooltip">This link</a> and <a href="#" class="tooltip-test" title="Tooltip">that link</a> have tooltips on hover.</p>
			</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
