"""Exercise the imported service at desktop, tablet and mobile widths."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':1000})
    # Verify layout and image fallback independently of external image availability.
    context.route('https://idecal.vn/**',lambda route:route.abort())
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    for width in [1440,820,390,320]:
        page.set_viewport_size({'width':width,'height':900})
        response=page.goto('http://127.0.0.1:4321/decal-dan-kinh-3d-van-song/',wait_until='networkidle')
        assert response.status==200
        assert page.locator('.wave-glass-page h1').count()==1
        assert page.locator('.wave-model').count()==3
        assert page.locator('.wave-price').all_text_contents()==['Giá từ 280.000đ/m2']*3
        assert page.locator('.wave-glass-page [data-interior-film-image] img').count()==5
        assert page.locator('.wave-questions details').count()==5
        assert page.locator('.wave-questions details[open]').count()==0
        page.locator('.wave-questions summary').first.click()
        assert page.locator('.wave-questions details[open]').count()==1
        page.locator('.wave-questions summary').first.press('Enter')
        assert page.locator('.wave-questions details[open]').count()==0
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
        assert page.locator('.wave-jump').count()==0
        page.locator('.wave-hero a[href="#mau-decal-van-song"]').click()
        assert page.url.endswith('#mau-decal-van-song')
        page.locator('.wave-gallery').scroll_into_view_if_needed()
        photos=page.locator('.wave-gallery [data-upload-photo]')
        assert photos.count()==6
        photos.first.click()
        assert page.locator('.wave-gallery dialog[open]').is_visible()
        page.keyboard.press('Escape')
        assert not page.locator('.wave-gallery dialog').is_visible()
        print(width,'px: models/prices, gallery, anchors, keyboard FAQ and no overflow verified')
    assert not errors,errors
    page.goto('http://127.0.0.1:4321/dich-vu/decal-mo-3d-van-song/',wait_until='networkidle')
    assert page.locator('link[rel=canonical]').get_attribute('href')=='https://idecal.vn/decal-dan-kinh-3d-van-song/'
    browser.close()
