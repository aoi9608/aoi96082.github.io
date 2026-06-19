function init() {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d"); // 描画コンテキスト取得

    /* フランス国旗 */
        ctx.fillStyle = "blue";
        ctx.fillRect(50, 100, 60, 120);

        ctx.fillStyle = "white";
        ctx.fillRect(110, 100, 60, 120);

        ctx.fillStyle = "red";
        ctx.fillRect(170, 100, 60, 120);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.strokeRect(50, 100, 180, 120);

    /* モルディブ国旗 */
        ctx.fillStyle = "crimson";
        ctx.fillRect(325, 100, 170, 120);

        ctx.fillStyle = "green";
        ctx.fillRect(335, 110, 150, 100);

        ctx.beginPath();
        ctx.arc(410, 160, 30, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(425, 160, 27, 0, Math.PI * 2);
        ctx.fillStyle = "green";
        ctx.fill();
}