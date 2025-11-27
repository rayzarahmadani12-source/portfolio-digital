function showPage(pageId) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

document.getElementById('follow-btn').addEventListener('click', function() {
  document.getElementById('biodata-preview').style.display = 'block';
});

document.getElementById('close-preview').addEventListener('click', function() {
  document.getElementById('biodata-preview').style.display = 'none';
});
