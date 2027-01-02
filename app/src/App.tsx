import { sendAll } from './exam/outbox';
import { mayLeave } from './leaveGuard';
import { lazy, Suspense, useState, useEffect, useCallback, useMemo } from 'react';
import type { SectionType } from './types';
import { allModules } from './data/modulesData';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ClosedModule } from './components/ClosedModule';
import { ModuleHeader } from './components/ModuleHeader';
import { UnitHeader, UnitModuleHeader } from './components/unit/UnitHeader';
import { ModuleWords, UnitsTab } from './components/unit/ModuleTabs';
import { UnitSectionPage } from './components/unit/UnitSectionPage';
import { learnersHaveUnits } from './data/courseUnits';
import { hasUnits, placeOf, unitsOf } from './units';
import { AccountNeeded } from './components/AccountNeeded';
import { AdminState } from './admin/AdminState';
import { DashboardView } from './components/DashboardView';
import { FlashcardsView } from './components/FlashcardsView';
import { DeckPage, DeckTabActions, FlashcardsHubView, ReviewSession } from './components/FlashcardsHubView';
import { FlashcardDialogProvider } from './components/FlashcardDialogProvider';
import { PictureDescriptionView } from './components/PictureDescriptionView';
import { SpeakingNav } from './components/speaking/SpeakingNav';
import { RolePlayView } from './components/speaking/RolePlay';
import { StimulusView } from './components/speaking/Stimulus';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { GrammarSectionView } from './components/GrammarSectionView';
import { VocabularyView } from './components/VocabularyView';
import { LanguageUseView } from './components/language-use/LanguageUseView';
import { ListeningView } from './components/listening/ListeningView';
import { ReadingView } from './components/reading/ReadingView';
import { readingSetsByModule } from './data/reading';
import { MaturaView } from './components/MaturaView';
import { WritingView } from './components/writing/WritingView';
import { writingPromptsByModule } from './data/writingPrompts';
import { HandbookPage } from './components/HandbookPage';
import { HandbookRulePage } from './components/HandbookRulePage';
import { entryBySlug } from './grammarHandbook';
import { DesignSystemShowcase } from './components/DesignSystemShowcase';
import { ProfilePage } from './components/ProfilePage';
import { SettingsPage } from './components/SettingsPage';
import { NotificationsPage } from './components/NotificationsPage';
import { HomeworkBanner } from './components/schedule/HomeworkBanner';
import { ChevronRight } from 'lucide-react';
import { useProgress } from './useProgress';
import { EXERCISE_PASS_SCORE } from './progress-context';
import { useCanOpen } from './access';
import { useUser } from './useUser';
import { isGuest } from './guest/guestUser';
import { useSettings } from './useSettings';
import { useSchedule } from './useSchedule';
import { useTeacherCards } from './useTeacherCards';
import { deckCounts, deckOf } from './decks';
import { myHomeworkProgress } from './homework';
import { useNow } from './useNow';
import { pictureOf, pictureTarget } from './pictureAnchors';
import { routeOf } from './userRoute';
import { DEFAULT_MODULE, ORAL_MOCK_ITEM, PANEL_MODULES_ITEM, REVIEW_ITEM, TEACHER_FILTER_ITEM, defaultSectionOf, isSpeakingSection, isStandalone, opensPanel, pageTargets, parseHash, toHash, type Route } from './routing';

// Loaded only for the role the server gave: a learner's browser never receives this code.
const TeacherStudentPage = lazy(() => import('./components/notes/TeacherStudentPage'));
const TeacherPanelPage = lazy(() => import('./components/teacher/TeacherPanelPage'));
const CalendarPage = lazy(() => import('./components/schedule/CalendarPage'));
const HomeworkListPage = lazy(() => import('./components/teacher/HomeworkListPage'));
const StudentLessonsPage = lazy(() => import('./components/schedule/StudentLessonsPage'));

/** The administrator's: nobody else's browser receives it. */
const AdminApp = lazy(() => import('./admin/AdminApp').catch(() => ({ default: () => <AdminState failed onRetry={() => window.location.reload()} /> })));

const ExamHomePage = lazy(() => import('./components/exam/ExamHomePage'));
const ExamResultPage = lazy(() => import('./components/exam/ExamResultPage'));
const ExamKeyPage = lazy(() => import('./components/exam/ExamKeyPage'));
const OralExamPage = lazy(() => import('./components/exam/OralExamPage'));
const ExamRunPage = lazy(() => import('./components/exam/ExamRunPage'));

const ACCOUNT_PAGES: SectionType[] = ['profile', 'powiadomienia', 'zajecia', 'zadania', 'kalendarz'];

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  /** The oral exam is going on: it takes the whole screen, as the written one does. */
  const [oralRunning, setOralRunning] = useState(false);
  const { user, students, classLoaded, markSignedOut } = useUser();
  const { t } = useSettings();
  const { state: progress, setCardStatus, touchModule } = useProgress();
  const schedule = useSchedule();
  const now = useNow();
  const isTeacher = user.role === 'teacher';
  const guest = isGuest(user);
  // Learners get the lessons of a module once its content is complete (courseUnits.ts); the teacher and the dev server see them all.
  const unitsOn = isTeacher || import.meta.env.DEV ? true : undefined;
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash, unitsOn));

  const { cardsOf, setLive } = useTeacherCards();

  const { moduleId: currentModuleId, section: activeSection } = route;
  const inFiszkiModule = activeSection === 'fiszki-hub' || !!route.fromHub;
  const canOpen = useCanOpen();
  const openModules = useMemo(() => allModules.filter((m) => canOpen(m.id)), [canOpen]);
  /** Any page of a module that takes a subscription, by whatever address: its contents and the price stand there instead. */
  const closed = !isStandalone(activeSection) && !canOpen(currentModuleId);
  /** One rule of the grammar handbook. Closed with its module, whose page stands at the address then. */
  const handbookRule = activeSection === 'repetytorium' ? entryBySlug(route.item) : undefined;
  const ruleClosed = !!handbookRule && !canOpen(handbookRule.module.id);
  const inModulePage = !isStandalone(activeSection) && !route.fromHub && !closed;
  // In a module with lessons a task opens on the page of its lesson; the old pages stay for what is wider than one lesson.
  const withUnits = (unitsOn ?? learnersHaveUnits(currentModuleId)) && inModulePage && hasUnits(currentModuleId);
  const place = withUnits ? placeOf(route) : undefined;
  const moduleTab = !withUnits || place ? undefined : activeSection === 'lekcja' ? 'units' : activeSection === 'fiszki' && !route.item ? 'words' : undefined;
  /** The old page to show, if any. */
  const shownSection = closed || place || moduleTab ? undefined : activeSection;

  useEffect(() => {
    const onHashChange = (e: HashChangeEvent) => {
      if (mayLeave()) setRoute(parseHash(new URL(e.newURL).hash, unitsOn));
      else window.history.pushState(null, '', e.oldURL);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [unitsOn]);

  const navigate = useCallback((next: Route) => {
    if (!mayLeave()) return;
    setRoute(next);
    window.location.hash = toHash(next);
    // Its search stands at the top; Back does not pass here and keeps the place in the list.
    if (next.section === 'repetytorium') window.scrollTo(0, 0);
  }, []);

  // Keep the address bar canonical (e.g. "#test" becomes "#czlowiek/gramatyka"): every page has its own shareable link.
  useEffect(() => {
    // Only the teacher can look at another learner's page; for a student the extra segment is dropped.
    const shown = isTeacher ? route : { ...route, viewUserId: undefined, item: route.section === 'dashboard' ? undefined : route.item };
    const canonical = `#${toHash(shown)}`;
    // A closed page keeps the address it was opened by: the homework on it is found by that.
    if (!closed && window.location.hash !== canonical) window.history.replaceState(null, '', canonical);
  }, [route, isTeacher, closed]);

  // Pages that are about an account: a guest has none and reads why it is needed.
  const forAccount = guest && ACCOUNT_PAGES.includes(activeSection);

  // The admin panel does not exist for anybody else: the address becomes their usual home.
  const noPanel = activeSection === 'admin' && !opensPanel(activeSection, user);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    if (noPanel) setRoute({ moduleId: DEFAULT_MODULE, section: 'dashboard' });
  }, [noPanel]);

  // The calendar is the teacher's, the lessons page the learner's: the other role lands on its dashboard.
  useEffect(() => {
    if (guest) return;
    // oxlint-disable-next-line react/set-state-in-effect
    if ((activeSection === 'kalendarz' && !isTeacher) || (activeSection === 'zajecia' && isTeacher)) navigate({ moduleId: DEFAULT_MODULE, section: 'dashboard' });
    // A learner's own homework is on the lessons page.
    // oxlint-disable-next-line react/set-state-in-effect
    if (activeSection === 'zadania' && !isTeacher) navigate({ moduleId: DEFAULT_MODULE, section: 'zajecia' });
  }, [activeSection, isTeacher, guest, navigate]);

  // Remember the module the learner worked in last: the dashboard opens its list of modules at it.
  useEffect(() => {
    if (inModulePage && !isTeacher) touchModule(currentModuleId);
  }, [inModulePage, currentModuleId, touchModule, isTeacher]);

  // The learner's check for new cards runs only where a new card makes a difference.
  useEffect(() => {
    setLive(activeSection === 'slownictwo' || activeSection === 'fiszki' || activeSection === 'fiszki-hub' || place?.section === 'reading');
  }, [activeSection, place?.section, setLive]);

  const handleSectionChange = (section: SectionType) => navigate({ moduleId: currentModuleId, section });
  const handleModuleChange = (moduleId: string) => navigate({ moduleId, section: defaultSectionOf(moduleId, unitsOn) });
  const handleOpenFromDashboard = (moduleId: string, section: SectionType) => navigate({ moduleId, section });
  const handleOpenDeck = (moduleId: string) => navigate({ moduleId, section: 'fiszki', fromHub: true });
  const handleOpenReview = () => navigate({ moduleId: DEFAULT_MODULE, section: 'fiszki-hub', item: REVIEW_ITEM });
  const handleOpenHub = () => navigate({ moduleId: DEFAULT_MODULE, section: 'fiszki-hub' });
  const handleOpenExam = () => navigate({ moduleId: DEFAULT_MODULE, section: 'egzamin' });
  const handleOpenHandbook = () => navigate({ moduleId: DEFAULT_MODULE, section: 'repetytorium' });
  const handleBackToClass = () => navigate({ moduleId: DEFAULT_MODULE, section: 'dashboard' });
  const handleOpenLesson = useCallback((id: string) => navigate({ moduleId: DEFAULT_MODULE, section: 'kalendarz', lessonId: id }), [navigate]);
  const handleCalendar = useCallback((day: string | undefined, lessonId?: string) => navigate({ moduleId: DEFAULT_MODULE, section: 'kalendarz', item: day, lessonId }), [navigate]);
  const handleOpenHomework = () => navigate({ moduleId: DEFAULT_MODULE, section: 'zadania' });
  const handleOpenSchedule = () => navigate({ moduleId: DEFAULT_MODULE, section: isTeacher ? 'kalendarz' : 'zajecia' });

  const currentModule = allModules.find((m) => m.id === currentModuleId) || allModules[0];
  const currentProgress = progress.modules[currentModule.id];

  const decks = useMemo(() => {
    const teacherCards = cardsOf(user.id);
    return Object.fromEntries(allModules.map((m) => [m.id, deckOf(m, progress, teacherCards)]));
  }, [progress, cardsOf, user.id]);
  const currentDeck = decks[currentModule.id];

  // Sidebar counters: only ids that still exist in the deck, in case data changed between sessions.
  const { masteredCardsMap, deckSizeMap, reviewCount } = useMemo(() => {
    const mastered: Record<string, number> = {};
    const sizes: Record<string, number> = {};
    let review = 0;
    for (const m of allModules) {
      const counts = deckCounts(decks[m.id], progress.modules[m.id]);
      mastered[m.id] = counts.mastered;
      sizes[m.id] = decks[m.id].length;
      if (canOpen(m.id)) review += counts.review;
    }
    return { masteredCardsMap: mastered, deckSizeMap: sizes, reviewCount: review };
  }, [decks, progress, canOpen]);

  const testScoresMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of allModules) {
      const best = progress.modules[m.id]?.test?.best;
      if (best !== undefined) map[m.id] = best;
    }
    return map;
  }, [progress]);

  // The learner's "Zajęcia" row: open items of homework still in time, and whether anything is overdue.
  const scheduleRow = useMemo(() => {
    if (isTeacher) return { label: t('cal.title'), active: activeSection === 'kalendarz' };
    if (schedule.myLessons.length === 0 && schedule.myHomework.length === 0) return undefined;
    let open = 0;
    let overdue = false;
    for (const h of schedule.myHomework) {
      const p = myHomeworkProgress(h, progress, now);
      if (p.overdue) overdue = true;
      else if (!p.complete && !p.checked) open += p.total - p.done;
    }
    return { label: t('zaj.title'), active: activeSection === 'zajecia', hint: open > 0 ? t('hw.sidebarCount', { n: open }) : undefined, alert: overdue };
  }, [isTeacher, activeSection, schedule.myLessons, schedule.myHomework, progress, now, t]);

  const homeworkRow = isTeacher ? { label: t('hw.titlePlural'), active: activeSection === 'zadania' } : undefined;

  const currentExercises = languageUseExercisesByModule[currentModule.id] ?? [];
  const currentListening = listeningSetsByModule[currentModule.id] ?? [];
  const currentReading = readingSetsByModule[currentModule.id] ?? [];
  const exercisesPassed = currentExercises.filter((e) => (currentProgress?.exercises?.[e.id]?.best ?? 0) >= EXERCISE_PASS_SCORE).length;

  const masteredIds = useMemo(() => new Set(currentProgress?.mastered ?? []), [currentProgress]);
  const reviewIds = useMemo(() => new Set(currentProgress?.review ?? []), [currentProgress]);

  // Which dashboard to show: the teacher sees the class, or one learner when the URL names one.
  const viewedStudent = isTeacher && route.viewUserId ? students.find((s) => s.id === route.viewUserId) : undefined;
  const dashboard =
    activeSection !== 'dashboard' ? null : isTeacher ? (
      !classLoaded ? null : viewedStudent ? (
        <Suspense fallback={null}>
          <TeacherStudentPage
            key={`${viewedStudent.id}-${route.item ?? ''}`}
            modules={allModules}
            student={viewedStudent}
            initialTab={route.item === 'zadania' ? 'homework' : route.item === 'fiszki' ? 'cards' : undefined}
            focusModuleId={allModules.find((m) => m.id === route.item)?.id}
            onOpenLesson={handleOpenLesson}
            onBackToClass={handleBackToClass}
            onSignedOut={markSignedOut}
          />
        </Suspense>
      ) : (
        <Suspense fallback={null}>
          <TeacherPanelPage
            modules={allModules}
            tab={route.item === PANEL_MODULES_ITEM ? 'modules' : 'students'}
            onTab={(tab) => navigate({ moduleId: DEFAULT_MODULE, section: 'dashboard', item: tab === 'modules' ? PANEL_MODULES_ITEM : undefined })}
          />
        </Suspense>
      )
    ) : (
      <DashboardView modules={allModules} user={user} onOpen={handleOpenFromDashboard} onOpenDeck={handleOpenDeck} onOpenReview={handleOpenReview} />
    );

  const deckView = (
    <FlashcardsView
      key={`${currentModule.id}-${route.item === TEACHER_FILTER_ITEM}`}
      cards={currentDeck}
      moduleTitle={currentModule.titlePl}
      moduleId={currentModule.id}
      masteredIds={masteredIds}
      reviewIds={reviewIds}
      focusCardId={route.item === TEACHER_FILTER_ITEM ? undefined : route.item}
      initialFilter={route.item === TEACHER_FILTER_ITEM ? 'teacher' : undefined}
      hideTitle={route.fromHub}
      onCardStatus={(cardId, status) => setCardStatus(currentModule.id, cardId, status)}
    />
  );

  // A closed page has one content for every address, but homework is found by the exact one.
  const banner = !isTeacher && (inModulePage || route.fromHub || closed) ? <HomeworkBanner closed={closed} targets={place ? [...new Set([...pageTargets(route), ...place.unit.sections[place.section]])] : closed ? [...pageTargets(route), routeOf(window.location.hash)] : pageTargets(route)} /> : null;

  // Exam work that waited for a connection goes out on any page: the server takes it for 24 hours only.
  useEffect(() => {
    if (guest) return;
    const go = () => void sendAll(user.id);
    go();
    window.addEventListener('online', go);
    return () => window.removeEventListener('online', go);
  }, [guest, user.id]);

  if (opensPanel(activeSection, user))
    return (
      <Suspense fallback={<AdminState failed={false} />}>
        <AdminApp item={route.item} />
      </Suspense>
    );

  // The exam has a screen of its own: no menu, no dictionary, no cards.
  if (activeSection === 'egzamin' && route.examPage === 'proba' && route.item && !guest)
    return (
      <Suspense fallback={null}>
        <ExamRunPage key={route.item} attemptId={route.item} />
      </Suspense>
    );

  return (
    <FlashcardDialogProvider teacherSignedIn={isTeacher ? true : undefined} signIn={null} onSignedOut={markSignedOut}>
    <div className="flex min-h-screen flex-col bg-page font-sans text-ink antialiased">
      {!oralRunning && (
      <Navbar
        activeSection={activeSection}
        onOpenSidebar={() => setSidebarOpen(true)}
        onSectionChange={handleSectionChange}
      />
      )}

      <div className="flex w-full flex-1">
        {!oralRunning && (
        <Sidebar
          modules={allModules}
          currentModuleId={isStandalone(activeSection) || inFiszkiModule ? null : currentModuleId}
          masteredCardsMap={masteredCardsMap}
          deckSizeMap={deckSizeMap}
          reviewCount={reviewCount}
          fiszkiActive={inFiszkiModule}
          examActive={activeSection === 'egzamin' || activeSection === 'matura'}
          handbookActive={activeSection === 'repetytorium'}
          testScoresMap={testScoresMap}
          isTeacher={isTeacher}
          dashboardActive={activeSection === 'dashboard'}
          scheduleRow={scheduleRow}
          homeworkRow={homeworkRow}
          units={withUnits ? unitsOf(currentModuleId).map((u) => ({ id: u.id, title: u.titlePl })) : undefined}
          currentUnitId={place?.unit.id}
          onSelectUnit={(unitId) => navigate({ moduleId: currentModuleId, section: 'lekcja', item: unitId })}
          onSelectModule={handleModuleChange}
          onSelectDashboard={handleBackToClass}
          onSelectFiszki={handleOpenHub}
          onSelectExam={handleOpenExam}
          onSelectHandbook={handleOpenHandbook}
          onSelectSchedule={handleOpenSchedule}
          onSelectHomework={handleOpenHomework}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        )}

        <main className={`w-full min-w-0 flex-1 ${oralRunning ? '' : 'p-4 sm:p-6 lg:p-8'}`}>
          {activeSection === 'design-system' && (
            <nav className="mb-6 flex items-center gap-1.5 text-sm text-ink-2" aria-label={t('misc.path')}>
              <a href="#dashboard" className="hover:text-primary hover:underline">
                {isTeacher ? t('side.teacherPanel') : t('dash.title')}
              </a>
              <ChevronRight className="h-3.5 w-3.5" />
              <a href="#ustawienia" className="hover:text-primary hover:underline">
                {t('misc.settings')}
              </a>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-ink">{t('nav.designSystem')}</span>
            </nav>
          )}

          {place && <UnitHeader module={currentModule} unit={place.unit} section={place.section} />}
          {withUnits && !place && <UnitModuleHeader module={currentModule} active={moduleTab} />}
          {inModulePage && !withUnits && (
            <ModuleHeader
              module={currentModule}
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
              shareRest={toHash({ moduleId: currentModule.id, section: activeSection })}
              deckSize={currentDeck.length}
              masteredCardsCount={masteredCardsMap[currentModule.id] || 0}
              testScore={testScoresMap[currentModule.id] ?? null}
              exercisesTotal={currentExercises.length}
              exercisesPassed={exercisesPassed}
              listeningTotal={currentListening.length}
              readingTotal={currentReading.length}
            />
          )}

          {banner}

          {closed && <ClosedModule module={currentModule} />}

          {dashboard}

          {forAccount && <AccountNeeded about={activeSection === 'zajecia' || activeSection === 'zadania' ? 'teacher' : 'account'} />}

          {place && <UnitSectionPage key={`${place.unit.id}-${place.section}`} module={currentModule} place={place} deck={currentDeck} />}
          {moduleTab === 'units' && <UnitsTab module={currentModule} />}
          {moduleTab === 'words' && <ModuleWords module={currentModule} deck={currentDeck} />}

          {activeSection === 'kalendarz' && isTeacher && (
            <Suspense fallback={null}>
              <CalendarPage day={route.item} lessonId={route.lessonId} onNavigate={handleCalendar} onSignedOut={markSignedOut} />
            </Suspense>
          )}

          {activeSection === 'zadania' && isTeacher && classLoaded && (
            <Suspense fallback={null}>
              <HomeworkListPage open={route.item && route.viewUserId ? { homeworkId: route.item, studentId: route.viewUserId } : undefined} onSignedOut={markSignedOut} />
            </Suspense>
          )}

          {activeSection === 'zajecia' && !isTeacher && !guest && (
            <Suspense fallback={null}>
              <StudentLessonsPage />
            </Suspense>
          )}

          {activeSection === 'fiszki-hub' && (route.item === REVIEW_ITEM ? <ReviewSession modules={openModules} /> : <FlashcardsHubView modules={openModules} closed={allModules.length - openModules.length} />)}

          {shownSection === 'fiszki' &&
            (route.fromHub ? (
              <DeckPage module={currentModule} cards={currentDeck}>
                {deckView}
              </DeckPage>
            ) : (
              <>
                <DeckTabActions moduleId={currentModule.id} />
                {deckView}
              </>
            ))}

          {shownSection && isSpeakingSection(shownSection) && <SpeakingNav active={shownSection} onChange={handleSectionChange} />}

          {shownSection === 'rola' && <RolePlayView key={currentModule.id} moduleId={currentModule.id} moduleTitle={currentModule.titlePl} task={rolePlayByModule[currentModule.id]} />}

          {shownSection === 'material' && <StimulusView key={currentModule.id} moduleId={currentModule.id} moduleTitle={currentModule.titlePl} task={stimulusByModule[currentModule.id]} />}

          {shownSection === 'opis-foto' && (
            <PictureDescriptionView key={pictureTarget(currentModule.id, pictureOf(currentModule, route.item))} moduleId={currentModule.id} data={pictureOf(currentModule, route.item)} moduleTitle={currentModule.titlePl} focusItem={route.item} />
          )}

          {shownSection === 'gramatyka' && (
            <GrammarSectionView
              key={currentModule.id}
              moduleId={currentModule.id}
              focusId={route.item}
              focusTask={route.task}
              rules={currentModule.grammarRules}
              questions={currentModule.testQuestions}
              passages={currentModule.testPassages}
              moduleTitle={currentModule.titlePl}
            />
          )}

          {shownSection === 'slownictwo' && (
            <VocabularyView
              key={currentModule.id}
              moduleId={currentModule.id}
              textId={route.item}
              texts={vocabularyTextsByModule[currentModule.id] ?? []}
              vocabulary={currentModule.vocabularyList}
              moduleTitle={currentModule.titlePl}
              teacherSignedIn={isTeacher}
            />
          )}

          {shownSection === 'srodki' && (
            <LanguageUseView
              key={currentModule.id}
              moduleId={currentModule.id}
              exercises={currentExercises}
              exerciseId={route.item}
              moduleTitle={currentModule.titlePl}
              results={currentProgress?.exercises}
              teacherSignedIn={isTeacher}
            />
          )}

          {shownSection === 'czytanie' && (
            <ReadingView key={currentModule.id} moduleId={currentModule.id} sets={currentReading} setId={route.item} moduleTitle={currentModule.titlePl} results={currentProgress?.reading} />
          )}

          {shownSection === 'sluchanie' && (
            <ListeningView key={currentModule.id} moduleId={currentModule.id} sets={currentListening} setId={route.item} moduleTitle={currentModule.titlePl} results={currentProgress?.listening} />
          )}

          {shownSection === 'pisanie' && (
            <WritingView key={currentModule.id} moduleId={currentModule.id} prompts={writingPromptsByModule[currentModule.id] ?? []} promptId={route.item} moduleTitle={currentModule.titlePl} />
          )}

          {activeSection === 'design-system' && <DesignSystemShowcase />}

          {activeSection === 'matura' && <MaturaView />}

          {activeSection === 'egzamin' && (route.item === ORAL_MOCK_ITEM ? (
            <Suspense fallback={null}>
              <OralExamPage onRunning={setOralRunning} />
            </Suspense>
          ) : (
            <Suspense fallback={null}>
              {route.examPage === 'wynik' && route.item && !guest ? <ExamResultPage key={route.item} attemptId={route.item} /> : route.examPage === 'odpowiedzi' && route.item && isTeacher ? <ExamKeyPage key={route.item} paperId={route.item} /> : <ExamHomePage paperId={route.examPage ? undefined : route.item} />}
            </Suspense>
          ))}

          {activeSection === 'profile' && !guest && <ProfilePage />}

          {activeSection === 'repetytorium' && !handbookRule && <HandbookPage />}
          {handbookRule && !ruleClosed && <HandbookRulePage key={handbookRule.slug} entry={handbookRule} withLessons={unitsOn ?? learnersHaveUnits(handbookRule.module.id)} />}
          {handbookRule && ruleClosed && <ClosedModule module={handbookRule.module} />}

          {activeSection === 'ustawienia' && <SettingsPage />}

          {activeSection === 'powiadomienia' && !guest && <NotificationsPage />}
        </main>
      </div>

    </div>
    </FlashcardDialogProvider>
  );
}

export default App;
