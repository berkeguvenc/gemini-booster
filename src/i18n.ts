/*
 * Copyright (C) 2026 Yağız Berke Güvenç
 *
 * This file is part of gemini-booster.
 *
 * gemini-booster is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * gemini-booster is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with gemini-booster. If not, see <https://www.gnu.org/licenses/>.
 */

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { getDefaultLanguage } from "./utils/language";

const resources = {
  en: {
    translation: {
      "appTitle": "Enhancer for Gemini",
      "searchPlaceholder": "Search",
      "prompts": "Prompts",
      "favorites": "Favorites",
      "notes": "Notes",
      "copy": "Copy",
      "copied": "✓",
      "noResults": "No results found.",
      "allData": "All Data",
      "allDataDesc": "Your Prompts, Favorites, and Notes are backed up in a single file.",
      "export": "Export",
      "import": "Import",
      "settings": "Settings",
      "bulkDeleteShow": "Show Bulk Operation Button",
      "clearAllData": "Clear All Data",
      "clearDataTitle": "Clear Data",
      "clearDataDesc": "Are you sure you want to delete all prompts and favorite responses? This action cannot be undone!",
      "cancel": "Cancel",
      "yesDelete": "Yes, Delete",
      "info": "Info",
      "ok": "OK",
      "importSuccess": "Data imported successfully!",
      "importFormatError": "Invalid file format! Please upload a valid backup file.",
      "importReadError": "File could not be read. Make sure it's a valid JSON file.",
      "clearedSuccess": "All data cleared.",
      "selectChatsToDelete": "Please select chats to delete.",
      "chatsDeletedSuccess": "Selected chats successfully deleted.",
      "chatsDeletedPartial": "{{deleted}} of {{total}} chats were deleted. The rest could not be deleted, please try again.",
      "chatsDeletedNone": "The selected chats could not be deleted. Please refresh the page and try again.",
      "bulkSelect": "Select",
      "deleting": "Deleting...",
      "deleteCount": "({{count}})",
      "deleteChatsTitle": "Delete Chats",
      "deleteChatsDesc": "Are you sure you want to permanently delete the selected {{count}} chats? This action cannot be undone. Do not leave the page!",
      "favoriteAnswers": "Favorite Responses",
      "promptLibrary": "Prompt Library",
      "myNotes": "My Notes",
      "searchIn": "Search in {{title}}...",
      "latest": "Latest",
      "noFavorites": "No favorite responses saved yet.",
      "noFavoritesDesc": "You can add responses to favorites by clicking the star icon below them.",
      "noFavoritesMatch": "No favorites matched your search.",
      "showLess": "Show less",
      "readMore": "Read more...",
      "goToChat": "Go to chat",
      "copyText": "Copy text",
      "delete": "Delete",
      "noPrompts": "No saved prompts yet.",
      "noPromptsDesc": "You can save your prompts by clicking the bookmark icon below your text.",
      "noPromptsMatch": "No prompts matched your search.",
      "copyPrompt": "Copy prompt",
      "writeNewNote": "Write a new note...",
      "saveNote": "Save Note",
      "noNotes": "You haven't added any notes yet.",
      "noNotesMatch": "No notes matched your search.",
      "copyNote": "Copy note",
      "removeFromFavorites": "Remove from favorites",
      "addToFavorites": "Add to favorites",
      "removePrompt": "Remove prompt",
      "savePrompt": "Save prompt",
      "chatFolders": "Chat Folders",
      "addToFolder": "Add to Folder",
      "createNewFolder": "Create New Folder",
      "folderName": "Folder Name",
      "selectFolder": "Select Folder",
      "chatsAddedToFolder": "Chats successfully added to the folder.",
      "removeFromFolder": "Remove from folder",
      "noFolders": "No folders found.",
      "noFoldersDesc": "You can create a folder to organize your chats.",
      "create": "Create",
      "folderColor": "Folder Color",
      "emptyFolder": "Empty folder",
      "close": "Close",
      "deleteFolderTitle": "Delete Folder",
      "deleteFolderDesc": "Are you sure you want to delete this folder?",
      "supportAndCommunity": "Support & Community",
      "rateExtension": "Rate Extension",
      "supportAndFeedback": "Support & Feedback",
      "donate": "Buy me a coffee"
    }
  },
  tr: {
    translation: {
      "appTitle": "Enhancer for Gemini",
      "searchPlaceholder": "Ara",
      "prompts": "İstemler",
      "favorites": "Favoriler",
      "notes": "Notlar",
      "copy": "Kopyala",
      "copied": "✓",
      "noResults": "Sonuç bulunamadı.",
      "allData": "Tüm Veriler",
      "allDataDesc": "İstemler, Favoriler ve Notlarınız tek bir dosyada yedeklenir.",
      "export": "Dışa Aktar",
      "import": "İçe Aktar",
      "settings": "Ayarlar",
      "bulkDeleteShow": "Toplu İşlem Butonu Göster",
      "clearAllData": "Tüm Verileri Temizle",
      "clearDataTitle": "Verileri Temizle",
      "clearDataDesc": "Tüm istemleri ve favori cevapları silmek istediğinize emin misiniz? Bu işlem geri alınamaz!",
      "cancel": "İptal",
      "yesDelete": "Evet, Sil",
      "info": "Bilgi",
      "ok": "Tamam",
      "importSuccess": "Veriler başarıyla içe aktarıldı!",
      "importFormatError": "Hatalı dosya formatı! Lütfen geçerli bir yedek dosyası yükleyin.",
      "importReadError": "Dosya okunamadı. Geçerli bir JSON dosyası olduğundan emin olun.",
      "clearedSuccess": "Tüm veriler temizlendi.",
      "selectChatsToDelete": "Lütfen silinecek sohbetleri seçin.",
      "chatsDeletedSuccess": "Seçilen sohbetler başarıyla silindi.",
      "chatsDeletedPartial": "{{total}} sohbetten {{deleted}} tanesi silindi. Kalanlar silinemedi, lütfen tekrar deneyin.",
      "chatsDeletedNone": "Seçilen sohbetler silinemedi. Lütfen sayfayı yenileyip tekrar deneyin.",
      "bulkSelect": "Seç",
      "deleting": "Siliniyor...",
      "deleteCount": "({{count}})",
      "deleteChatsTitle": "Sohbetleri Sil",
      "deleteChatsDesc": "Seçilen {{count}} sohbeti kalıcı olarak silmek istediğinize emin misiniz? Bu işlem geri alınamaz. Sayfadan ayrılmayın!",
      "favoriteAnswers": "Favori Cevaplar",
      "promptLibrary": "İstem Kütüphanesi",
      "myNotes": "Notlarım",
      "searchIn": "{{title}} içinde ara...",
      "latest": "En son",
      "noFavorites": "Henüz favori yanıt kaydedilmedi.",
      "noFavoritesDesc": "Yanıtların altındaki yıldız ikonuna tıklayarak favorilere ekleyebilirsin.",
      "noFavoritesMatch": "Aramanızla eşleşen favori bulunamadı.",
      "showLess": "Daha az göster",
      "readMore": "Devamını oku...",
      "goToChat": "Sohbete git",
      "copyText": "Metni kopyala",
      "delete": "Sil",
      "noPrompts": "Henüz kayıtlı istem (prompt) yok.",
      "noPromptsDesc": "Kendi yazdığınız satırların altındaki yer işareti ikonuna tıklayarak istemlerinizi kaydedebilirsiniz.",
      "noPromptsMatch": "Aramanızla eşleşen istem bulunamadı.",
      "copyPrompt": "İstemi kopyala",
      "writeNewNote": "Yeni bir not yazın...",
      "saveNote": "Notu Kaydet",
      "noNotes": "Henüz hiç not eklemediniz.",
      "noNotesMatch": "Aramanızla eşleşen not bulunamadı.",
      "copyNote": "Notu kopyala",
      "removeFromFavorites": "Favorilerden çıkar",
      "addToFavorites": "Favorilere ekle",
      "removePrompt": "İstemi çıkar",
      "savePrompt": "İstemi kaydet",
      "chatFolders": "Sohbet Klasörleri",
      "addToFolder": "Klasöre Ekle",
      "createNewFolder": "Yeni Klasör Oluştur",
      "folderName": "Klasör Adı",
      "selectFolder": "Klasör Seç",
      "chatsAddedToFolder": "Sohbetler klasöre başarıyla eklendi.",
      "removeFromFolder": "Klasörden çıkar",
      "noFolders": "Henüz klasör bulunmuyor.",
      "noFoldersDesc": "Sohbetlerinizi düzenlemek için yeni bir klasör oluşturabilirsiniz.",
      "create": "Oluştur",
      "folderColor": "Klasör Rengi",
      "emptyFolder": "Boş klasör",
      "close": "Kapat",
      "deleteFolderTitle": "Klasörü Sil",
      "deleteFolderDesc": "Bu klasörü silmek istediğinize emin misiniz?",
      "supportAndCommunity": "Destek ve Topluluk",
      "rateExtension": "Eklentiyi Değerlendir",
      "supportAndFeedback": "Destek ve Geri Bildirim",
      "donate": "Kahve Ismarla"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDefaultLanguage(), // overridden by the saved setting, if any
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
