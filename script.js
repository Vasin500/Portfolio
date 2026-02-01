// เปิด Modal และแสดงรูปใหญ่
function openModal(imgSrc) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");

  modal.style.display = "flex";
  modalImg.src = imgSrc;
}

// ปิด Modal
function closeModal(event) {
  const modal = document.getElementById("modal");

  // ถ้ากดที่พื้นหลัง หรือปุ่ม X ให้ปิด
  if (
    event.target.id === "modal" ||
    event.target.className === "close-btn"
  ) {
    modal.style.display = "none";
  }
}
