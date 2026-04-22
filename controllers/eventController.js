const eventModel = require('../models/eventModel');

function validatePayload(body) {
  const errors = [];

  if (!body.title || !body.title.trim()) {
    errors.push('제목은 필수입니다.');
  }

  if (!body.start_at) {
    errors.push('시작일시는 필수입니다.');
  }

  if (!body.end_at) {
    errors.push('종료일시는 필수입니다.');
  }

  if (body.start_at && body.end_at && new Date(body.start_at) > new Date(body.end_at)) {
    errors.push('종료일시는 시작일시보다 같거나 늦어야 합니다.');
  }

  if (body.color_code && !/^#([0-9a-fA-F]{6})$/.test(body.color_code)) {
    errors.push('색상 코드는 #RRGGBB 형식이어야 합니다.');
  }

  return errors;
}

function toDbPayload(body) {
  return {
    title: body.title.trim(),
    description: (body.description || '').trim(),
    start_at: body.start_at,
    end_at: body.end_at,
    color_code: body.color_code || '#3788d8',
    is_all_day: body.is_all_day ? 1 : 0
  };
}

exports.getEvents = async (req, res, next) => {
  try {
    const rows = await eventModel.findAll();
    const events = rows.map((row) => ({
      id: row.event_id,
      title: row.title,
      start: row.start_at.replace(' ', 'T'),
      end: row.end_at.replace(' ', 'T'),
      allDay: Boolean(row.is_all_day),
      backgroundColor: row.color_code,
      borderColor: row.color_code,
      extendedProps: {
        description: row.description,
        color_code: row.color_code,
        created_at: row.created_at,
        updated_at: row.updated_at
      }
    }));

    res.json({ success: true, data: events });
  } catch (error) {
    next(error);
  }
};

exports.getEventById = async (req, res, next) => {
  try {
    const row = await eventModel.findById(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: '일정을 찾을 수 없습니다.' });
    }
    res.json({ success: true, data: row });
  } catch (error) {
    next(error);
  }
};

exports.createEvent = async (req, res, next) => {
  try {
    const errors = validatePayload(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: errors.join(' ') });
    }

    const created = await eventModel.create(toDbPayload(req.body));
    res.status(201).json({ success: true, data: created, message: '일정이 등록되었습니다.' });
  } catch (error) {
    next(error);
  }
};

exports.updateEvent = async (req, res, next) => {
  try {
    const exists = await eventModel.findById(req.params.id);
    if (!exists) {
      return res.status(404).json({ success: false, message: '수정할 일정이 없습니다.' });
    }

    const errors = validatePayload(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: errors.join(' ') });
    }

    const updated = await eventModel.update(req.params.id, toDbPayload(req.body));
    res.json({ success: true, data: updated, message: '일정이 수정되었습니다.' });
  } catch (error) {
    next(error);
  }
};

exports.deleteEvent = async (req, res, next) => {
  try {
    const exists = await eventModel.findById(req.params.id);
    if (!exists) {
      return res.status(404).json({ success: false, message: '삭제할 일정이 없습니다.' });
    }

    await eventModel.remove(req.params.id);
    res.json({ success: true, message: '일정이 삭제되었습니다.' });
  } catch (error) {
    next(error);
  }
};
