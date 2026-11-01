// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML
// in legacy/ and re-run, or take ownership of this file and delete this header.
export default function GsapGuidePage() {
  return (
    <>
      <section className="section">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content home-hero">
            <div className="h1-center">
              <div className="p1">Resources</div>
              <h1 stagger-page="letter" className="display-2">GSAP Guide</h1>
            </div>
            <div className="hero-info-container"></div>
          </div>
        </div>
      </section>
      <section className="section box-padding-top">
        <div className="w-layout-blockcontainer page_container w-container">
          <div className="content resources gsap">
            <h1>Text animations</h1>
            <div className="content-sg-right">
              <p className="p2">
                Add the Custom Attributes on the text/div below to activate the text animation on any element on this template.
              </p>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="letter" className="p1">Stagger letter</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="word" className="p1">Stagger word</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On page load</div>
                <h2 stagger-page="line" className="p1">Stagger line</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="letter" className="p1">Stagger letter</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="word" className="p1">Stagger word</h2>
              </div>
              <div className="flex-vertical-left box">
                <div className="paragraph">On scroll</div>
                <h2 stagger-scroll="line" className="p1">Stagger line</h2>
              </div>
            </div>
            <div className="flex-vertical-left center">
              <h1>Cursor Image Trail (Home hero)</h1>
              <p stagger-scroll="line" className="p2">
                This script creates a mouse-following
                <strong>image trail effect</strong>
                using GSAP. When you move the cursor over a section with fc-trail-image="component", it dynamically fades and scales images in and out, leaving a trail. You can customize behavior using attributes like fc-trail-image-threshold, fc-trail-image-scale-from, and more—
                <strong>all within PausaPune’s custom attribute panel.</strong>
                <br />
              </p>
              <pre contentEditable="false" className="w-code-block" style={{ display: "block", overflowX: "auto", background: "#2b2b2b", color: "#f8f8f2", padding: "0.5em" }}>
                <code className="language-javascript" style={{ whiteSpace: "pre-wrap" }}>
                  <span>
                    <span>{"<!-- GSAP Trail Image Effect -->"}</span>
                  </span>
                  <span>
                    <span></span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{"<"}</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>style</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{">"}</span>
                    <span className="xml css"></span>
                  </span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml css hljs-selector-attr">[trail-image=list]</span>
                    <span className="xml css"></span>
                    <span className="xml css" style={{ color: "#dcc6e0" }}>img</span>
                    <span className="xml css">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml css" style={{ color: "#ffd700" }}>opacity</span>
                    <span className="xml css">:</span>
                    <span className="xml css" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml css">;</span>
                  </span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml css" style={{ color: "#ffd700" }}>position</span>
                    <span className="xml css">: absolute;</span>
                  </span>
                  <span>will-change: transform;</span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml css" style={{ color: "#ffd700" }}>pointer-events</span>
                    <span className="xml css">: none;</span>
                  </span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml css" style={{ color: "#ffd700" }}>max-width</span>
                    <span className="xml css">: none;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>
                    <span className="xml css"></span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{"</"}</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>style</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{">"}</span>
                    <span></span>
                  </span>
                  <span></span>
                  <span>
                    <span></span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{"<"}</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>script</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{">"}</span>
                    <span className="xml javascript"></span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">{"MathUtils = {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">lerp</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>a, b, n</span>
                    <span className="xml javascript hljs-function">{") =>"}</span>
                    <span className="xml javascript">(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">- n) * a + n * b,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">distance</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>x1, y1, x2, y2</span>
                    <span className="xml javascript hljs-function">{") =>"}</span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>Math</span>
                    <span className="xml javascript">.hypot(x2 - x1, y2 - y1)</span>
                  </span>
                  <span>{"};"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">getMousePos =</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>e, container</span>
                    <span className="xml javascript hljs-function">{") =>"}</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">rect = container.getBoundingClientRect();</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>return</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">: e.clientX - rect.left,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">: e.clientY - rect.top</span>
                  </span>
                  <span>{"};"}</span>
                  <span>{"};"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-class" style={{ color: "#dcc6e0" }}>class</span>
                    <span className="xml javascript hljs-class"></span>
                    <span className="xml javascript hljs-class" style={{ color: "#00e0e0" }}>Image</span>
                    <span className="xml javascript hljs-class"></span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>constructor</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>el</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".DOM = {"}</span>
                    <span className="xml javascript hljs-attr">el</span>
                    <span className="xml javascript">{": el };"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".defaultStyle = {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">scale</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">opacity</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript"></span>
                  </span>
                  <span>{"};"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.getRect();</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.initEvents();</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>initEvents</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>window</span>
                    <span className="xml javascript">.addEventListener(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'resize'</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.resize());</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>resize</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">gsap.set(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.DOM.el,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.defaultStyle);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.getRect();</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>getRect</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.rect =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.DOM.el.getBoundingClientRect();</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>isActive</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>return</span>
                    <span className="xml javascript">gsap.isTweening(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.DOM.el) ||</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.DOM.el.style.opacity !=</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-class" style={{ color: "#dcc6e0" }}>class</span>
                    <span className="xml javascript hljs-class"></span>
                    <span className="xml javascript hljs-class" style={{ color: "#00e0e0" }}>ImageTrail</span>
                    <span className="xml javascript hljs-class"></span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>constructor</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>
                      list, mouseThreshold, opacityFrom, scaleFrom, opacityTo, scaleTo, mainDuration, mainEase, fadeOutDuration, fadeOutDelay, fadeOutEase, resetIndex, resetIndexDelay
                    </span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".DOM = {"}</span>
                    <span className="xml javascript hljs-attr">content</span>
                    <span className="xml javascript">{": list };"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.images = [];</span>
                  </span>
                  <span>
                    <span className="xml javascript">[...this.DOM.content.querySelectorAll(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'img'</span>
                    <span className="xml javascript">)].forEach(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>img</span>
                    <span className="xml javascript hljs-function">{"=>"}</span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.images.push(</span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>new</span>
                    <span className="xml javascript">Image(img)));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imagesTotal =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.images.length;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imgPosition =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.zIndexVal =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.threshold =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(mouseThreshold) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>100</span>
                    <span className="xml javascript">: mouseThreshold;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.frameCount =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.resetIndex = resetIndex ===</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>null</span>
                    <span className="xml javascript">?</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"false"</span>
                    <span className="xml javascript">: resetIndex;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.resetIndexDelay =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(resetIndexDelay) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>200</span>
                    <span className="xml javascript">: resetIndexDelay;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.opacityFrom =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(opacityFrom) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.6</span>
                    <span className="xml javascript">: opacityFrom;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.scaleFrom =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(scaleFrom) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.8</span>
                    <span className="xml javascript">: scaleFrom;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.opacityTo =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(opacityTo) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">: opacityTo;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.scaleTo =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(scaleTo) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">: scaleTo;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mainDuration =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(mainDuration) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.7</span>
                    <span className="xml javascript">: mainDuration;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mainEase = mainEase ===</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>null</span>
                    <span className="xml javascript">?</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'power3'</span>
                    <span className="xml javascript">: mainEase;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutDuration =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(fadeOutDuration) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">: fadeOutDuration;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutDelay =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>isNaN</span>
                    <span className="xml javascript">(fadeOutDelay) ?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.3</span>
                    <span className="xml javascript">: fadeOutDelay;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutEase = fadeOutEase ===</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>null</span>
                    <span className="xml javascript">?</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'power3'</span>
                    <span className="xml javascript">: fadeOutEase;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".mousePos = {"}</span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">{"};"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".lastMousePos = {"}</span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">{"};"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".cacheMousePos = {"}</span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">{"};"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.stopAnimationFrame =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>false</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>render</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">distance = MathUtils.distance(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.x,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.y,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.lastMousePos.x,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.lastMousePos.y);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.x = MathUtils.lerp(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.x ||</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.x,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.x,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.1</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.y = MathUtils.lerp(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.y ||</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.y,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.y,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0.1</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">{"(distance >"}</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".threshold) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.showNextImage();</span>
                  </span>
                  <span>
                    <span className="xml javascript">++</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.zIndexVal;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imgPosition =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".imgPosition <"}</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imagesTotal -</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">?</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imgPosition +</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.lastMousePos =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos;</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>let</span>
                    <span className="xml javascript">isIdle =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>true</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>for</span>
                    <span className="xml javascript">(</span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>let</span>
                    <span className="xml javascript">img</span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>of</span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".images) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">{"(img.isActive()) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">isIdle =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>false</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>break</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">{"(isIdle) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.frameCount++;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.resetIndex ===</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"true"</span>
                    <span className="xml javascript">&&</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".frameCount >="}</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">{".resetIndexDelay) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.frameCount =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imgPosition =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">(</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.zIndexVal !==</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">{") {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.zIndexVal =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">(!</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.stopAnimationFrame) requestAnimationFrame(</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.render());</span>
                  </span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-function" style={{ color: "#00e0e0" }}>showNextImage</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">img =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.images[</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.imgPosition];</span>
                  </span>
                  <span>gsap.killTweensOf(img.DOM.el);</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">randomRotation = gsap.utils.random(-</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>15</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>15</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">xStart = (</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.x /</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>window</span>
                    <span className="xml javascript">.innerWidth) *</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>100</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">xEnd = (</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.x /</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>window</span>
                    <span className="xml javascript">.innerWidth) *</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>100</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">yStart =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.cacheMousePos.y - img.rect.height /</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>2</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">yEnd =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mousePos.y - img.rect.height /</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>2</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span></span>
                  <span>gsap.timeline()</span>
                  <span>{".set(img.DOM.el, {"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">opacity</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.opacityFrom,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">scale</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.scaleFrom,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">zIndex</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.zIndexVal,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>`</span>
                    <span className="xml javascript hljs-subst" style={{ color: "#abe338" }}>{"${xStart}"}</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>vw`</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">: yStart,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">rotationZ</span>
                    <span className="xml javascript">: randomRotation</span>
                  </span>
                  <span>{"})"}</span>
                  <span>{".to(img.DOM.el, {"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">ease</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mainEase,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>`</span>
                    <span className="xml javascript hljs-subst" style={{ color: "#abe338" }}>{"${xEnd}"}</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>vw`</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">: yEnd,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">opacity</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.opacityTo,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">scale</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.scaleTo,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">rotationZ</span>
                    <span className="xml javascript">: randomRotation,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">duration</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.mainDuration</span>
                  </span>
                  <span>{"})"}</span>
                  <span>{".to(img.DOM.el, {"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">ease</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutEase,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">opacity</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">scale</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.scaleFrom,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">duration</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutDuration,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">delay</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>this</span>
                    <span className="xml javascript">.fadeOutDelay,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">onComplete</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>{"gsap.set(img.DOM.el, {"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">x</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">y</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">scale</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">opacity</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">zIndex</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>1</span>
                    <span className="xml javascript">,</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript hljs-attr">rotationZ</span>
                    <span className="xml javascript">:</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript"></span>
                  </span>
                  <span>{"});"}</span>
                  <span>{"}"}</span>
                  <span>{"});"}</span>
                  <span>{"}"}</span>
                  <span>{"}"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>document</span>
                    <span className="xml javascript">.addEventListener(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"DOMContentLoaded"</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">requestAnimationFrame(</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">components =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>document</span>
                    <span className="xml javascript">.querySelectorAll(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'[trail-image=component]'</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>let</span>
                    <span className="xml javascript">imageTrails = [];</span>
                  </span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>for</span>
                    <span className="xml javascript">(</span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>let</span>
                    <span className="xml javascript">i =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">{"; i < components.length; i++) {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">list = components[i].querySelector(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'[trail-image=list]'</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">mouseThreshold =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseInt</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-threshold'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">opacityFrom =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-opacity-from'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">scaleFrom =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-scale-from'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">opacityTo =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-opacity-to'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">scaleTo =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-scale-to'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">mainDuration =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-main-duration'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">mainEase = components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-main-ease'</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">fadeOutDuration =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-fade-out-duration'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">fadeOutDelay =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseFloat</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-fade-out-delay'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">fadeOutEase = components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-fade-out-ease'</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">resetIndex = components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-reset-index'</span>
                    <span className="xml javascript">);</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>const</span>
                    <span className="xml javascript">resetIndexDelay =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>parseInt</span>
                    <span className="xml javascript">(components[i].getAttribute(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'trail-image-reset-index-delay'</span>
                    <span className="xml javascript">));</span>
                  </span>
                  <span></span>
                  <span>
                    <span className="xml javascript">components[i].addEventListener(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>'mousemove'</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-function" style={{ color: "#dcc6e0" }}>function</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function" style={{ color: "#f5ab35" }}>ev</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">(imageTrails[i].resetIndex ===</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"true"</span>
                    <span className="xml javascript">{"&& imageTrails[i].frameCount >"}</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">)</span>
                  </span>
                  <span>
                    <span className="xml javascript">imageTrails[i].frameCount =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>imageTrails[i].mousePos = getMousePos(ev, components[i]);</span>
                  <span>{"});"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript">components[i].addEventListener(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"mouseenter"</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-function" style={{ color: "#dcc6e0" }}>function</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">imageTrails[i].stopAnimationFrame =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>false</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript">requestAnimationFrame(</span>
                    <span className="xml javascript hljs-function">{"() =>"}</span>
                    <span className="xml javascript">imageTrails[i].render());</span>
                  </span>
                  <span></span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>if</span>
                    <span className="xml javascript">(imageTrails[i].resetIndex ===</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"true"</span>
                    <span className="xml javascript">{") {"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">imageTrails[i].imgPosition =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>
                    <span className="xml javascript">imageTrails[i].frameCount =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>0</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"}"}</span>
                  <span>{"});"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript">components[i].addEventListener(</span>
                    <span className="xml javascript" style={{ color: "#abe338" }}>"mouseleave"</span>
                    <span className="xml javascript">,</span>
                    <span className="xml javascript hljs-function" style={{ color: "#dcc6e0" }}>function</span>
                    <span className="xml javascript hljs-function">(</span>
                    <span className="xml javascript hljs-function">)</span>
                    <span className="xml javascript">{"{"}</span>
                  </span>
                  <span>
                    <span className="xml javascript">imageTrails[i].stopAnimationFrame =</span>
                    <span className="xml javascript" style={{ color: "#f5ab35" }}>true</span>
                    <span className="xml javascript">;</span>
                  </span>
                  <span>{"});"}</span>
                  <span></span>
                  <span>
                    <span className="xml javascript">imageTrails.push(</span>
                    <span className="xml javascript" style={{ color: "#dcc6e0" }}>new</span>
                    <span className="xml javascript">ImageTrail(</span>
                  </span>
                  <span>list,</span>
                  <span>mouseThreshold,</span>
                  <span>opacityFrom,</span>
                  <span>scaleFrom,</span>
                  <span>opacityTo,</span>
                  <span>scaleTo,</span>
                  <span>mainDuration,</span>
                  <span>mainEase,</span>
                  <span>fadeOutDuration,</span>
                  <span>fadeOutDelay,</span>
                  <span>fadeOutEase,</span>
                  <span>resetIndex,</span>
                  <span>resetIndexDelay</span>
                  <span>));</span>
                  <span>{"}"}</span>
                  <span>{"});"}</span>
                  <span>{"});"}</span>
                  <span>
                    <span className="xml javascript"></span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{"</"}</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>script</span>
                    <span className="xml" style={{ color: "#ffa07a" }}>{">"}</span>
                  </span>
                </code>
              </pre>
              <div className="w-richtext">
                <h3>Attributes</h3>
                <p>‍</p>
                <p>trail-image="component"</p>
                <p>*Required</p>
                <p>Defines the entire interactive image trail wrapper</p>
                <p>‍</p>
                <p>trail-image="list"</p>
                <p>*Required</p>
                <p>{"The wrapper that contains all the <img> elements to animate"}</p>
                <p>‍</p>
                <p>trail-image-threshold</p>
                <p>Optional</p>
                <p>Minimum mouse movement (in px) before next image is triggered</p>
                <p>‍</p>
                <p>trail-image-opacity-from</p>
                <p>Optional</p>
                <p>Starting opacity value for each image (e.g. 0.6)</p>
                <p>‍</p>
                <p>trail-image-scale-from</p>
                <p>Optional</p>
                <p>Starting scale value for each image (e.g. 0.8)</p>
                <p>‍</p>
                <p>trail-image-opacity-to</p>
                <p>Optional</p>
                <p>Final opacity value when image appears (e.g. 1)</p>
                <p>‍</p>
                <p>trail-image-scale-to</p>
                <p>Optional</p>
                <p>Final scale value when image appears (e.g. 1)</p>
                <p>‍</p>
                <p>trail-image-main-duration</p>
                <p>Optional</p>
                <p>Duration (in seconds) of the image entering animation</p>
                <p>‍</p>
                <p>trail-image-main-ease</p>
                <p>Optional</p>
                <p>GSAP easing function (e.g. power3, sine.inOut)</p>
                <p>‍</p>
                <p>trail-image-fade-out-duration</p>
                <p>Optional</p>
                <p>How long the image takes to fade out</p>
                <p>‍</p>
                <p>trail-image-fade-out-delay</p>
                <p>Optional</p>
                <p>How long to wait before fading out</p>
                <p>‍</p>
                <p>trail-image-fade-out-ease</p>
                <p>Optional</p>
                <p>GSAP easing function for the fade out</p>
                <p>‍</p>
                <p>trail-image-reset-index</p>
                <p>Optional</p>
                <p>"true" resets image index when idle or on mouse enter</p>
                <p>‍</p>
                <p>trail-image-reset-index-delay</p>
                <p>Optional</p>
                <p>Number of frames before reset happens if reset-index is "true"</p>
                <p>‍</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
