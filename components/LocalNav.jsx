import React from 'react';

export default function LocalNav() {
  return (
    <nav id="ac-localnav" className="no-js" lang="en-SG" dir="ltr" data-sticky data-analytics-activitymap-region-id="local nav" role="navigation" aria-label="Local">
    		<div className="ac-ln-wrapper">
    			<div className="ac-ln-background"></div>
    			<div className="ac-ln-content">
    				<div className="ac-ln-title">
    					<a href="https://www.apple.com/sg/airpods-pro/" data-analytics-title="product index">
    						AirPods Pro 3
    					</a>
    				</div>
    				<div className="ac-ln-menu">
    					<a href="#ac-ln-menustate" className="ac-ln-menucta-anchor ac-ln-menucta-anchor-open" id="ac-ln-menustate-open" role="button">
    						<span className="ac-ln-menucta-anchor-label">Local Nav Menu</span>
    					</a>
    					<a href="#" className="ac-ln-menucta-anchor ac-ln-menucta-anchor-close" id="ac-ln-menustate-close" role="button">
    						<span className="ac-ln-menucta-anchor-label">Local Nav Menu</span>
    					</a>
    					<div className="ac-ln-menu-tray">
    						<ul className="ac-ln-menu-items">
    							<li className="ac-ln-menu-item">
    								<span className="ac-ln-menu-link current" role="link" aria-disabled="true" aria-current="page">Overview</span>
    							</li>
    							<li className="ac-ln-menu-item">
    								<a href="https://www.apple.com/sg/airpods-pro/hearing-health/" className="ac-ln-menu-link" data-analytics-title="hearing health">Hearing Health</a>
    							</li>
    							<li className="ac-ln-menu-item">
    								<a href="https://www.apple.com/sg/airpods-pro/specs/" className="ac-ln-menu-link" data-analytics-title="tech specs">Tech Specs</a>
    							</li>
    							<li className="ac-ln-menu-item">
    								<a href="https://www.apple.com/sg/airpods-pro/compare/" className="ac-ln-menu-link" data-analytics-title="compare">Compare</a>
    							</li>
    						</ul>
    					</div>
    					<div className="ac-ln-actions">
    						<div className="ac-ln-action ac-ln-action-menucta" aria-hidden="true">
    							<label htmlFor="ac-ln-menustate" className="ac-ln-menucta">
    													<span className="ac-ln-menucta-chevron"></span>
    												</label>
    						</div>
    						<div className="ac-ln-action ac-ln-action-button">
    							<a className="ac-ln-button" href="https://www.apple.com/sg/shop/goto/buy_airpods/airpods_pro_3" data-analytics-title="buy - airpods pro 3">Buy <span className="ac-ln-action-product">AirPods Pro 3</span></a>
    						</div>
    					</div>
    				</div>
    			</div>
    		</div>
    	</nav>
  );
}
