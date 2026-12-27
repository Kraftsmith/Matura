import { useCallback } from 'react';
import { format, type UiLang } from '../../i18n';
import { useSettings } from '../../useSettings';

/**
 * Kept out of i18n.ts on purpose: that file ships to every learner, this one only reaches the teacher's
 * browser, in the lazy chunk loaded after sign-in.
 */
const pl = {
  'notes.tabProgress': 'Postępy',
  'notes.tabNotes': 'Notatki',
  'notes.tabsLabel': 'Widok ucznia',
  'notes.private': 'Widzisz je tylko Ty.',
  'notes.hide': 'Ukryj notatki',
  'notes.show': 'Pokaż notatki',
  'notes.placeholder': 'Co warto zapamiętać o uczniu?',
  'notes.newLabel': 'Nowa notatka',
  'notes.formatting': 'Formatowanie',
  'notes.bold': 'Pogrubienie (Ctrl+B)',
  'notes.italic': 'Kursywa (Ctrl+I)',
  'notes.bullets': 'Lista punktowana',
  'notes.numbers': 'Lista numerowana',
  'notes.add': 'Dodaj notatkę',
  'notes.loading': 'Wczytywanie notatek…',
  'notes.loadFailed': 'Nie udało się wczytać notatek.',
  'notes.retry': 'Spróbuj ponownie',
  'notes.notSaved': 'Nie zapisano',
  'notes.more': 'Pokaż więcej',
  'notes.less': 'Pokaż mniej',
  'notes.pin': 'Przypnij',
  'notes.unpin': 'Odepnij',
  'notes.edit': 'Edytuj',
  'notes.delete': 'Usuń',
  'notes.save': 'Zapisz',
  'notes.cancel': 'Anuluj',
  'notes.deleted': 'Notatka usunięta',
  'notes.deleteFailed': 'Nie udało się usunąć notatki.',
  'notes.undo': 'Cofnij',
  'notes.resetKeeps': 'Notatki nauczyciela zostaną zachowane.',
  'notes.pinned': 'Przypięta',
  'stud.course': 'Przygotowanie do matury',
  'stud.passedOf': 'z {n} zadań zaliczonych',
  'stud.parts': 'Części egzaminu',
  'stud.words': 'Opanowane słówka',
  'stud.noTasks': 'Zrobione zadania pojawią się tutaj.',
  'stud.level': 'poziom {level}',
  'stud.goal': 'cel: {goal}',
  'stud.examIn': 'do matury {n} dni',
  'stud.write': 'Napisz',
  'stud.doneOf': 'Zrobione {done} z {total}',
  'stud.answers': 'Zobacz odpowiedzi',
};

type NotesKey = keyof typeof pl;

const en: Record<NotesKey, string> = {
  'notes.tabProgress': 'Progress',
  'notes.tabNotes': 'Notes',
  'notes.tabsLabel': 'Student view',
  'notes.private': 'Only you can see them.',
  'notes.hide': 'Hide notes',
  'notes.show': 'Show notes',
  'notes.placeholder': 'What is worth remembering about the student?',
  'notes.newLabel': 'New note',
  'notes.formatting': 'Formatting',
  'notes.bold': 'Bold (Ctrl+B)',
  'notes.italic': 'Italic (Ctrl+I)',
  'notes.bullets': 'Bulleted list',
  'notes.numbers': 'Numbered list',
  'notes.add': 'Add note',
  'notes.loading': 'Loading notes…',
  'notes.loadFailed': 'Could not load the notes.',
  'notes.retry': 'Try again',
  'notes.notSaved': 'Not saved',
  'notes.more': 'Show more',
  'notes.less': 'Show less',
  'notes.pin': 'Pin',
  'notes.unpin': 'Unpin',
  'notes.edit': 'Edit',
  'notes.delete': 'Delete',
  'notes.save': 'Save',
  'notes.cancel': 'Cancel',
  'notes.deleted': 'Note deleted',
  'notes.deleteFailed': 'Could not delete the note.',
  'notes.undo': 'Undo',
  'notes.resetKeeps': 'Teacher notes will be kept.',
  'notes.pinned': 'Pinned',
  'stud.course': 'Exam preparation',
  'stud.passedOf': 'of {n} tasks passed',
  'stud.parts': 'Exam parts',
  'stud.words': 'Mastered words',
  'stud.noTasks': 'Finished tasks will appear here.',
  'stud.level': '{level} level',
  'stud.goal': 'goal: {goal}',
  'stud.examIn': '{n} days to the exam',
  'stud.write': 'Write',
  'stud.doneOf': 'Done {done} of {total}',
  'stud.answers': 'See the answers',
};

const dictionaries: Record<UiLang, Record<NotesKey, string>> = { pl, en };

export const useNotesStrings = () => {
  const { uiLang } = useSettings();
  return useCallback((key: NotesKey, vars?: Record<string, string | number>) => format(dictionaries[uiLang][key], vars), [uiLang]);
};
