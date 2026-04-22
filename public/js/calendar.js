const calendarEl = document.getElementById('calendar');
const eventModalEl = document.getElementById('eventModal');
const eventModal = new bootstrap.Modal(eventModalEl);
const eventForm = document.getElementById('eventForm');
const alertBox = document.getElementById('alertBox');

const eventIdInput = document.getElementById('eventId');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const startInput = document.getElementById('start_at');
const endInput = document.getElementById('end_at');
const colorInput = document.getElementById('color_code');
const allDayInput = document.getElementById('is_all_day');

const detailPanel = document.getElementById('detailPanel');
const eventModalTitle = document.getElementById('eventModalTitle');
const saveButton = document.getElementById('saveButton');
const editModeButton = document.getElementById('editModeButton');
const deleteButton = document.getElementById('deleteButton');
const openCreateButton = document.getElementById('openCreateButton');

let viewMode = 'create';

function showAlert(message, type = 'success') {
  alertBox.className = `alert alert-${type}`;
  alertBox.textContent = message;
  alertBox.classList.remove('d-none');
  setTimeout(() => alertBox.classList.add('d-none'), 3000);
}

function toLocalDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDateTime(value) {
  if (!value) return '-';
  return new Date(value).toLocaleString('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit'
  });
}

function resetForm() {
  eventForm.reset();
  eventIdInput.value = '';
  colorInput.value = '#3788d8';
  detailPanel.classList.add('d-none');
  editModeButton.classList.add('d-none');
  deleteButton.classList.add('d-none');
  saveButton.classList.remove('d-none');
  Array.from(eventForm.elements).forEach((el) => el.disabled = false);
}

function setMode(mode) {
  viewMode = mode;
  if (mode === 'detail') {
    eventModalTitle.textContent = '일정 상세';
    detailPanel.classList.remove('d-none');
    editModeButton.classList.remove('d-none');
    deleteButton.classList.remove('d-none');
    saveButton.classList.add('d-none');
    Array.from(eventForm.elements).forEach((el) => el.disabled = true);
  } else if (mode === 'edit') {
    eventModalTitle.textContent = '일정 수정';
    detailPanel.classList.add('d-none');
    editModeButton.classList.add('d-none');
    deleteButton.classList.remove('d-none');
    saveButton.classList.remove('d-none');
    Array.from(eventForm.elements).forEach((el) => el.disabled = false);
  } else {
    eventModalTitle.textContent = '일정 등록';
    detailPanel.classList.add('d-none');
    editModeButton.classList.add('d-none');
    deleteButton.classList.add('d-none');
    saveButton.classList.remove('d-none');
    Array.from(eventForm.elements).forEach((el) => el.disabled = false);
  }
}

function fillDetail(eventData) {
  document.getElementById('detailTitle').textContent = eventData.title || '-';
  document.getElementById('detailColorChip').style.backgroundColor = eventData.color_code || '#3788d8';
  document.getElementById('detailColorText').textContent = eventData.color_code || '#3788d8';
  document.getElementById('detailStart').textContent = formatDateTime(eventData.start_at);
  document.getElementById('detailEnd').textContent = formatDateTime(eventData.end_at);
  document.getElementById('detailDescription').textContent = eventData.description || '-';
  document.getElementById('detailCreatedAt').textContent = formatDateTime(eventData.created_at);
  document.getElementById('detailUpdatedAt').textContent = formatDateTime(eventData.updated_at);
}

function fillForm(eventData) {
  eventIdInput.value = eventData.event_id || eventData.id || '';
  titleInput.value = eventData.title || '';
  descriptionInput.value = eventData.description || '';
  startInput.value = toLocalDateTime(eventData.start_at || eventData.start);
  endInput.value = toLocalDateTime(eventData.end_at || eventData.end);
  colorInput.value = eventData.color_code || eventData.backgroundColor || '#3788d8';
  allDayInput.checked = Boolean(eventData.is_all_day || eventData.allDay);
}

async function loadEventDetail(id) {
  const response = await fetch(`/api/events/${id}`);
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || '상세 조회에 실패했습니다.');
  return result.data;
}

const calendar = new FullCalendar.Calendar(calendarEl, {
  initialView: 'dayGridMonth',
  locale: 'ko',
  height: 'auto',
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  },
  buttonText: {
    today: '오늘',
    month: '월',
    week: '주',
    day: '일'
  },
  events: async (fetchInfo, successCallback, failureCallback) => {
    try {
      const response = await fetch('/api/events');
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || '일정 조회 실패');
      successCallback(result.data);
    } catch (error) {
      failureCallback(error);
      showAlert(error.message, 'danger');
    }
  },
  dateClick(info) {
    resetForm();
    setMode('create');
    const start = `${info.dateStr}T09:00`;
    const end = `${info.dateStr}T10:00`;
    startInput.value = start;
    endInput.value = end;
    eventModal.show();
  },
  eventClick: async (info) => {
    try {
      resetForm();
      const eventData = await loadEventDetail(info.event.id);
      fillForm(eventData);
      fillDetail(eventData);
      setMode('detail');
      eventModal.show();
    } catch (error) {
      showAlert(error.message, 'danger');
    }
  }
});

calendar.render();

openCreateButton.addEventListener('click', () => {
  resetForm();
  setMode('create');
  eventModal.show();
});

editModeButton.addEventListener('click', async () => {
  setMode('edit');
});

deleteButton.addEventListener('click', async () => {
  const id = eventIdInput.value;
  if (!id) return;
  if (!confirm('이 일정을 삭제하시겠습니까?')) return;

  try {
    const response = await fetch(`/api/events/${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || '삭제 실패');
    eventModal.hide();
    calendar.refetchEvents();
    showAlert(result.message || '일정이 삭제되었습니다.');
  } catch (error) {
    showAlert(error.message, 'danger');
  }
});

eventForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    title: titleInput.value,
    description: descriptionInput.value,
    start_at: startInput.value,
    end_at: endInput.value,
    color_code: colorInput.value,
    is_all_day: allDayInput.checked
  };

  const id = eventIdInput.value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/events/${id}` : '/api/events';

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || '저장 실패');

    eventModal.hide();
    calendar.refetchEvents();
    showAlert(result.message || '저장되었습니다.');
  } catch (error) {
    showAlert(error.message, 'danger');
  }
});
