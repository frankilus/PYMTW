// Exercise the visible topic control at each viewport size.
exports.chooseToolTopic=async function chooseToolTopic(page,topic){
 const picker=page.locator('#topic-picker');
 if(await picker.isVisible())await picker.selectOption(topic);
 else await page.locator('#tool-categories button[data-category="'+topic+'"]').click();
};
