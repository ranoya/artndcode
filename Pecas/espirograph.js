


export default ({
  p5,
  el = "iddoelemento",
  fcolor = "#000000",
  bgcolor = "#FFFFFF",
  space = 10,
}) => {
    let sketch = function (p) {
      
    p.a = 0;
    p.ra=0;
    p.rb=0;
    p.g=0;
    p.b = false;
    p.c = 0;
    
    p.pausa = function () {
      p.noLoop();
    };

    p.roda = function () {
      p.loop();
    };

    p.cnv = "";

    p.setup = function () {
      p.cnv = p.createCanvas(
        document.getElementById(el).clientWidth,
        document.getElementById(el).clientHeight,
      );

      p.background(fcolor);
        p.stroke(bgcolor);
        p.strokeWeight(1);

    };

    p.draw = function () {
      p.push();
      p.translate(document.getElementById(el).clientWidth/2, document.getElementById(el).clientHeight/2);

      
      p.rotate(p.a);
  
    if(!p.b) {
        p.stroke(bgcolor);
        } else {
        p.stroke(fcolor);
        }

        console.log(fcolor);
  
        p.line((document.getElementById(el).clientWidth / 5) + Math.cos(p.ra) * 30, 0, (document.getElementById(el).clientWidth / 3.3) + Math.cos(p.rb) * 30, 0);


        p.line(0, 0, 300, 300);

        p.stroke("#FF0000");
        p.line(0, 0, 200, 200);

        p.pop();
  
    p.a += 0.02;
    p.ra += 0.15;
    p.rb += 0.22;
        p.c++;
        
        console.log(p.a + " " + p.ra + " " + p.rb + " " + p.c + " " + p.g);

  
    if(p.c>360) { 
        p.c=0;
        p.g++;
    }
  
    if(p.g>4) {
        if (!p.b) { p.b=true; } else { p.b=false; }
       p. g=0;
        }
    
    
    };

    p.windowResized = function () {
      p.cnv = p.resizeCanvas(
        document.getElementById(el).clientWidth,
        document.getElementById(el).clientHeight,
      );

      p.setup();
      p.loop();
    };
  };

  return new p5(sketch, el);
};
