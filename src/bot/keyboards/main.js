/**
 * Main Menu Keyboards
 */

import { Markup } from 'telegraf';
import { BUTTON_LABELS } from '../../config/constants.js';

/**
 * Main menu keyboard
 */
export const mainMenuKeyboard = () => {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback(BUTTON_LABELS.TEXT_TO_QR, 'mode_text'),
      Markup.button.callback(BUTTON_LABELS.IMAGE_TO_QR, 'mode_image'),
    ],
    [
      Markup.button.callback(BUTTON_LABELS.URL_TO_QR, 'mode_url'),
      Markup.button.callback(BUTTON_LABELS.FILE_TO_QR, 'mode_file'),
    ],
    [
      Markup.button.callback(BUTTON_LABELS.SETTINGS, 'settings'),
      Markup.button.callback(BUTTON_LABELS.HELP, 'help'),
    ],
  ]);
};

/**
 * Back to main menu keyboard
 */
export const backToMainKeyboard = () => {
  return Markup.inlineKeyboard([
    [Markup.button.callback(BUTTON_LABELS.BACK, 'back_to_main')],
  ]);
};

/**
 * Cancel keyboard
 */
export const cancelKeyboard = () => {
  return Markup.inlineKeyboard([
    [Markup.button.callback(BUTTON_LABELS.CANCEL, 'cancel')],
  ]);
};

/**
 * QR result keyboard
 */
export const qrResultKeyboard = () => {
  return Markup.inlineKeyboard([
    [Markup.button.callback(BUTTON_LABELS.GENERATE_ANOTHER, 'generate_another')],
    [Markup.button.callback(BUTTON_LABELS.BACK, 'back_to_main')],
  ]);
};

export default {
  mainMenuKeyboard,
  backToMainKeyboard,
  cancelKeyboard,
  qrResultKeyboard,
};
