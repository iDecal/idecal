import { blockLabels, renderPage, validPage } from '../lib/page-builder.mjs';
import { pageTemplates } from '../data/page-templates.mjs';
import previewCss from '../styles/page-builder.css?raw';

const id = value => document.getElementById(value);
const form = id('page-form');
const blocks = id('editor-blocks');
const picker = id('editor-pages');
const preview = id('page-preview');
const published = id('published-page');
const fields = { title: form.elements.namedItem('title'), slug: form.elements.namedItem('slug'), description: form.elements.namedItem('description') };
const empty = () => ({ title: '', slug: '', description: '', blocks: [] });
let page = empty();
let pages = [];
let sha;
let originalSlug = null;
let dirty = false;
let saving = false;
let previewTimer;
let draggedIndex = null;
const status = (message, error = false) => {
  id('editor-status').textContent = message;
  id('editor-status').toggleAttribute('data-error', error);
};
const itemFields = [
  ['title', 'Tiêu đề'], ['body', 'Mô tả', true], ['image', 'URL ảnh'], ['imageAlt', 'Mô tả ảnh'], ['link', 'Liên kết sản phẩm'],
];
const defaults = {
  hero: () => ({ type: 'hero', heading: 'Giới thiệu dịch vụ', body: '', image: '', imageAlt: '', link: '', linkLabel: '' }),
  cards: () => ({ type: 'cards', heading: 'Sản phẩm nổi bật', items: [{ title: '', body: '', image: '', imageAlt: '', link: '' }] }),
  faq: () => ({ type: 'faq', heading: 'Câu hỏi thường gặp', items: [{ title: '', body: '' }] }),
  text: () => ({ type: 'text', heading: 'Thông tin', body: '' }),
};

function updatePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    preview.srcdoc = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0} ${previewCss}</style><body>${renderPage(page)}</body></html>`;
  }, 150);
}

function button(label, action, disabled = false) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = label;
  el.disabled = disabled;
  el.addEventListener('click', action);
  return el;
}

function field(target, [key, label, multiline]) {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement(multiline ? 'textarea' : 'input');
  if (multiline) input.rows = 3;
  input.value = target[key] ?? '';
  input.addEventListener('input', () => {
    target[key] = input.value;
    dirty = true;
    updatePreview();
  });
  wrapper.append(input);
  return wrapper;
}

function moveBlock(from, to) {
  if (to === from || to < 0 || to >= page.blocks.length) return;
  const [block] = page.blocks.splice(from, 1);
  page.blocks.splice(to, 0, block);
  changed();
  id('block-status').textContent = `Đã chuyển khối ${blockLabels[block.type]} đến vị trí ${to + 1}.`;
  blocks.children[to]?.querySelector('button:not([disabled])')?.focus();
}

function clearDropMarkers() {
  for (const card of blocks.children) card.removeAttribute('data-drop-side');
}

function redrawBlocks() {
  blocks.replaceChildren();
  page.blocks.forEach((block, index) => {
    const card = document.createElement('section');
    card.className = 'editor-panel';
    const heading = document.createElement('h2');
    heading.textContent = `${index + 1}. ${blockLabels[block.type]}`;
    const actions = document.createElement('div');
    actions.className = 'editor-actions';
    const handle = document.createElement('span');
    handle.className = 'editor-drag-handle';
    handle.textContent = '⋮⋮';
    handle.draggable = page.blocks.length > 1;
    handle.title = 'Kéo để đổi thứ tự khối';
    handle.setAttribute('aria-hidden', 'true');
    handle.addEventListener('dragstart', event => {
      if (saving || !event.dataTransfer) { event.preventDefault(); return; }
      draggedIndex = index;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(index));
    });
    handle.addEventListener('dragend', () => { draggedIndex = null; clearDropMarkers(); });
    const sideAt = event => {
      const bounds = card.getBoundingClientRect();
      return event.clientY < bounds.top + bounds.height / 2 ? 'before' : 'after';
    };
    card.addEventListener('dragover', event => {
      if (draggedIndex === null || index === draggedIndex) return;
      event.preventDefault();
      clearDropMarkers();
      card.dataset.dropSide = sideAt(event);
    });
    card.addEventListener('drop', event => {
      if (draggedIndex === null) return;
      event.preventDefault();
      const from = draggedIndex;
      const insertion = index + (sideAt(event) === 'after' ? 1 : 0);
      draggedIndex = null;
      clearDropMarkers();
      moveBlock(from, insertion - (from < insertion ? 1 : 0));
    });
    actions.append(
      handle,
      button('Lên', () => moveBlock(index, index - 1), index === 0),
      button('Xuống', () => moveBlock(index, index + 1), index === page.blocks.length - 1),
      button('Bỏ khối', () => { page.blocks.splice(index, 1); changed(); }),
    );
    card.append(heading, actions, field(block, ['heading', 'Tiêu đề khối']));
    if (block.type === 'hero' || block.type === 'text') card.append(field(block, ['body', 'Nội dung', true]));
    if (block.type === 'hero') {
      for (const config of [['image', 'URL ảnh'], ['imageAlt', 'Mô tả ảnh'], ['linkLabel', 'Tên nút liên hệ'], ['link', 'Liên kết nút']]) card.append(field(block, config));
    }
    if (Array.isArray(block.items)) {
      const faq = block.type === 'faq';
      const configs = faq ? [['title', 'Câu hỏi'], ['body', 'Câu trả lời', true]] : itemFields;
      block.items.forEach((item, itemIndex) => {
        const group = document.createElement('fieldset');
        const legend = document.createElement('legend');
        legend.textContent = `${faq ? 'Câu hỏi' : 'Sản phẩm'} ${itemIndex + 1}`;
        group.append(legend, ...configs.map(config => field(item, config)));
        group.append(button('Bỏ mục', () => { block.items.splice(itemIndex, 1); changed(); }));
        card.append(group);
      });
      card.append(button(faq ? 'Thêm câu hỏi' : 'Thêm sản phẩm', () => {
        block.items.push(Object.fromEntries(configs.map(([key]) => [key, ''])));
        changed();
      }, block.items.length >= (faq ? 16 : 12)));
    }
    blocks.append(card);
  });
  for (const control of document.querySelectorAll('[data-add]')) control.disabled = page.blocks.length >= 24;
  for (const control of document.querySelectorAll('[data-template]')) {
    const template = pageTemplates.find(item => item.id === control.dataset.template);
    control.disabled = page.blocks.length + template.blocks.length > 24;
  }
}

function changed() {
  dirty = true;
  redrawBlocks();
  updatePreview();
}

function select(value) {
  originalSlug = value || null;
  page = value ? structuredClone(pages.find(item => item.slug === value)) : empty();
  for (const [key, input] of Object.entries(fields)) input.value = page[key];
  fields.slug.readOnly = !!value;
  picker.value = value;
  dirty = false;
  id('duplicate-page').disabled = !value;
  published.hidden = true;
  redrawBlocks();
  updatePreview();
}

function refreshPicker() {
  picker.replaceChildren(new Option('Trang mới', ''), ...pages.map(item => new Option(item.title, item.slug)));
}

for (const [key, input] of Object.entries(fields)) {
  input.addEventListener('input', () => {
    page[key] = input.value;
    dirty = true;
    updatePreview();
  });
}

picker.addEventListener('change', () => {
  const value = picker.value;
  if (!saving && (!dirty || confirm('Bỏ thay đổi chưa xuất bản?'))) select(value);
  else picker.value = originalSlug || '';
});
id('new-page').addEventListener('click', () => {
  if (!saving && (!dirty || confirm('Bỏ thay đổi chưa xuất bản?'))) select('');
});
id('duplicate-page').addEventListener('click', () => {
  if (saving || !originalSlug) return;
  const template = structuredClone(page);
  select('');
  page = { ...template, slug: '' };
  fields.title.value = page.title;
  fields.description.value = page.description;
  changed();
  fields.slug.focus();
});
for (const control of document.querySelectorAll('[data-add]')) {
  control.addEventListener('click', () => {
    page.blocks.push(defaults[control.dataset.add]());
    changed();
    blocks.lastElementChild?.querySelector('input')?.focus();
  });
}

for (const control of document.querySelectorAll('[data-template]')) {
  control.addEventListener('click', () => {
    const template = pageTemplates.find(item => item.id === control.dataset.template);
    const first = page.blocks.length;
    if (!template || first + template.blocks.length > 24) return;
    page.blocks.push(...template.blocks.map(type => defaults[type]()));
    changed();
    id('block-status').textContent = `Đã chèn mẫu ${template.name}.`;
    blocks.children[first]?.querySelector('input')?.focus();
  });
}

for (const [name, mobile] of [['desktop-preview', false], ['mobile-preview', true]]) {
  id(name).addEventListener('click', () => {
    preview.toggleAttribute('data-mobile', mobile);
    id('desktop-preview').setAttribute('aria-pressed', String(!mobile));
    id('mobile-preview').setAttribute('aria-pressed', String(mobile));
  });
}
window.addEventListener('beforeunload', event => {
  if (dirty) event.preventDefault();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (saving) return;
  if (!validPage(page)) {
    status('Điền đầy đủ các trường của từng khối. Liên kết cần bắt đầu bằng / hoặc https://.', true);
    return;
  }
  if (!confirm(`Xuất bản trang tại /trang/${page.slug}/?`)) return;
  saving = true;
  form.inert = true;
  status('Đang gửi trang lên GitHub…');
  try {
    const response = await fetch('/api/admin/pages', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sha, page, originalSlug }) });
    const result = await response.json();
    if (!response.ok) {
      if (result.error === 'duplicate_slug') throw new Error('Đường dẫn này đã được sử dụng.');
      if (response.status === 409) throw new Error('Danh sách trang vừa thay đổi ở phiên khác. Bản chỉnh sửa của bạn vẫn ở đây, hãy tải lại danh sách rồi thử lại.');
      throw new Error('Chưa lưu được trang. Kiểm tra quyền GitHub và thử lại.');
    }
    sha = result.sha;
    pages = [...pages.filter(item => item.slug !== page.slug), structuredClone(page)];
    refreshPicker();
    select(page.slug);
    published.href = result.path;
    published.hidden = false;
    status('Đã lưu lên GitHub. Trang được cập nhật khi Cloudflare Pages triển khai xong.');
  } catch (error) {
    status(error.message, true);
  } finally {
    saving = false;
    form.inert = false;
  }
});

try {
  const response = await fetch('/api/admin/pages', { cache: 'no-store' });
  if (response.status === 401 || response.status === 403) {
    id('editor-login').hidden = false;
    status('Bạn cần đăng nhập bằng tài khoản có quyền chỉnh sửa website.', true);
  } else {
    if (!response.ok) throw new Error();
    ({ pages, sha } = await response.json());
    refreshPicker();
    select('');
    id('editor-workspace').hidden = false;
    status('');
  }
} catch {
  status('Không tải được danh sách trang. Vui lòng thử lại sau.', true);
}
