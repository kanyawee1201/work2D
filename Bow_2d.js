import { getContext } from "./Bow_2d_module.js";

document.addEventListener("DOMContentLoaded", function(){
    const ctx = getContext("#mycanvas");
    const canvas = document.getElementById("myCanvas");
    

    // ท้องฟ้า
    ctx.save();
    ctx.translate(-1500, -370);
    ctx.scale(30, 7);
    ctx.fillStyle = "rgba(10, 126, 235, 1)";
    ctx.fillRect(50, 50, 50, 50);
    ctx.restore();

    // แม่น้ำ
    ctx.save();
    ctx.translate(100, 320);
    ctx.scale(2.5, 2.5);
    ctx.beginPath();
    ctx.moveTo(250, 0);              
    ctx.quadraticCurveTo(230, 250, 270, 500);  
    ctx.lineTo(320, 500);          
    ctx.quadraticCurveTo(280, 250, 300, 0);    
    ctx.closePath();
    ctx.fillStyle = "skyblue";       
    ctx.fill();
    ctx.restore();

    // ภูเขา
    ctx.save();
    ctx.translate(-120, -20);
    ctx.scale(2, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.quadraticCurveTo(240, -110, 400, 350);
    ctx.closePath();
    ctx.fillStyle = "rgba(77, 56, 34, 1)";
    ctx.fill();
    ctx.restore();

    // ภูเขา
    ctx.save();
    ctx.translate(570, -20);
    ctx.scale(2, 1);
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.quadraticCurveTo(240, -110, 400, 350);
    ctx.closePath();
    ctx.fillStyle = "rgba(77, 56, 34, 1)";
    ctx.fill();
    ctx.restore();

    // ตัวบ้าน 
    ctx.save();
    ctx.translate(700, 250);
    ctx.scale(0.9, 0.9);
    ctx.beginPath();
    ctx.rect(200, 300, 150, 120);   
    ctx.fillStyle = "lightyellow";
    ctx.fill();
    ctx.strokeStyle = "brown";
    ctx.lineWidth = 2;
    ctx.stroke();

    // หลังคา
    ctx.beginPath();
    ctx.moveTo(190, 300);   
    ctx.lineTo(275, 230);   
    ctx.lineTo(360, 300);   
    ctx.closePath();
    ctx.fillStyle = "sienna";
    ctx.fill();
    ctx.stroke();

    // ประตู 
    ctx.beginPath();
    ctx.rect(260, 360, 40, 60);
    ctx.fillStyle = "peru";
    ctx.fill();
    ctx.stroke();

    // หน้าต่าง
    ctx.beginPath();
    ctx.rect(220, 320, 40, 40);
    ctx.rect(290, 320, 40, 40);
    ctx.fillStyle = "skyblue";
    ctx.fill();
    ctx.stroke();
    ctx.restore();

        
    // ลำต้น
    ctx.save();
    ctx.translate(880, 220);
    ctx.fillStyle = "#8B5A2B";
    ctx.fillRect(180, 250, 40, 100);

    // ใบไม้ (วงกลม)
    ctx.beginPath();
    ctx.arc(200, 230, 50, 0, Math.PI * 2); // วงกลมใหญ่
    ctx.arc(160, 220, 40, 0, Math.PI * 2); // ซ้าย
    ctx.arc(240, 220, 40, 0, Math.PI * 2); // ขวา
    ctx.fillStyle = "pink";
    ctx.fill();
    ctx.closePath();
    ctx.restore();

    
    // ตัวบ้าน 
    ctx.save();
    ctx.translate(1050, 466);
    ctx.fillStyle = "orange";
    ctx.fillRect(100, 100, 100, 60);

    // หลังคา 
    ctx.fillStyle = "brown";
    ctx.beginPath();
    ctx.moveTo(90, 100);
    ctx.lineTo(150, 60);
    ctx.lineTo(210, 100);
    ctx.closePath();
    ctx.fill();
    ctx.restore();


    // แปลงช้าว
    ctx.save();
    ctx.translate(-310, 280);
    ctx.scale(1.5, 1.5);
    ctx.fillStyle = '#5e361dff'; 
    ctx.fillRect(50, 100, 400, 200);

    for(let row=0; row<10; row++){
    for(let col=0; col<20; col++){
    const x = 55 + col*20;
    const y = 105 + row*18;
    ctx.fillStyle = '#dfdb20ff';
    ctx.fillRect(x, y, 2, 10);
    ctx.fillStyle = '#29a325ff';
    ctx.beginPath();
    ctx.arc(x+1, y, 4, 0, Math.PI * 2);
    ctx.fill();
    }   
}
    ctx.restore();


    ctx.save();
    ctx.translate(300, -10);
    ctx.scale(1, 1);
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(50, 50, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    

        


































})