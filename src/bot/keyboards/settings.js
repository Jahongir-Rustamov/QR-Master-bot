/**
 * Settings Keyboards - O'zbekcha
 */

import { Markup } from 'telegraf';
import { BUTTON_LABELS, QR_SIZES, COLORS } from '../../config/constants.js';

/**
 * Settings menu keyboard
 */
export const settingsKeyboard = () => {
  return Markup.inlineKeyboard([
    [Markup.button.callback(BUTTON_LABELS.CHANGE_COLOR, 'settings_color')],
    [Markup.button.callback(BUTTON_LABELS.CHANGE_BG_COLOR, 'settings_bgcolor')],
    [Markup.button.callback(BUTTON_LABELS.CHANGE_SIZE, 'settings_size')],
    [Markup.button.callback(BUTTON_LABELS.RESET_SETTINGS, 'settings_reset')],
    [Markup.button.callback(BUTTON_LABELS.BACK, 'back_to_main')],
  ]);
};

/**
 * Color selection keyboard
 */
export const colorKeyboard = () => {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('⚫️ Qora', 'color_black'),
      Markup.button.callback('🔴 Qizil', 'color_red'),
    ],
    [
      Markup.button.callback('🔵 Ko\'k', 'color_blue'),
      Markup.button.callback('🟢 Yashil', 'color_green'),
    ],
    [
      Markup.button.callback('🟣 Binafsha', 'color_purple'),
      Markup.button.callback('🟠 To\'q sariq', 'color_orange'),
    ],
    [Markup.button.callback(BUTTON_LABELS.BACK, 'settings')],
  ]);
};

/**
 * Background color selection keyboard
 */
export const bgColorKeyboard = () => {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('⚪️ Oq', 'bgcolor_white'),
      Markup.button.callback('🟡 Sariq', 'bgcolor_yellow'),
    ],
    [
      Markup.button.callback('🩷 Pushti', 'bgcolor_pink'),
      Markup.button.callback('🩵 Och ko\'k', 'bgcolor_lightblue'),
    ],
    [Markup.button.callback(BUTTON_LABELS.BACK, 'settings')],
  ]);
};

/**
 * Size selection keyboard
 */
export const sizeKeyboard = () => {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('📱 Kichik (256px)', 'size_256'),
      Markup.button.callback('💻 O\'rta (512px)', 'size_512'),
    ],
    [
      Markup.button.callback('🖥 Katta (1024px)', 'size_1024'),
      Markup.button.callback('📺 Juda katta (2048px)', 'size_2048'),
    ],
    [Markup.button.callback(BUTTON_LABELS.BACK, 'settings')],
  ]);
};

export default {
  settingsKeyboard,
  colorKeyboard,
  bgColorKeyboard,
  sizeKeyboard,
};
