const imageUrl = "http://localhost:4000/img/sample.png";
const canvas = document.getElementById("canvas");
const result = document.getElementById("result");
const ctx = canvas.getContext("2d");

document.getElementById("run").addEventListener("click", () => {
  result.textContent = "Loading image...";
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const image = new Image();
  image.crossOrigin = "anonymous";

  image.onload = () => {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    try {
      ctx.getImageData(0, 0, 1, 1);
      canvas.toDataURL();
      result.textContent = "Success: canvas remained readable after drawing the cross-origin image.";
    } catch (error) {
      result.textContent = "Failure: canvas is tainted.\n\n" + error;
    }
  };

  image.onerror = (error) => {
    result.textContent = "Image failed to load.\n\n" + error;
  };

  image.src = imageUrl + "?t=" + Date.now();
});
