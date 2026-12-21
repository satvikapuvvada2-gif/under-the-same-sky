// Safe browser storage helpers
function safeGet(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

// Minimal visual used for published Reader Stories
const READER_VISUAL_SVG = `
  <svg viewBox="0 0 320 155" class="scene-svg">
    <defs>
      <linearGradient id="rd-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F7EFE4"/>
        <stop offset="100%" stop-color="#E6DFD2"/>
      </linearGradient>
    </defs>
    <rect width="320" height="155" fill="url(#rd-sky)"/>
    <circle cx="160" cy="76" r="46" fill="#FFFFFF" opacity="0.7"/>
    <path d="M98 92 Q129 82 160 94 Q191 82 222 92 L222 114 Q191 104 160 116 Q129 104 98 114 Z" fill="#FAF8F5" stroke="#3B5943" stroke-width="1.6" stroke-linejoin="round"/>
    <line x1="160" y1="94" x2="160" y2="116" stroke="#3B5943" stroke-width="1.4"/>
    <circle class="anim-pulse" cx="160" cy="54" r="6" fill="#D9825B" opacity="0.85"/>
  </svg>
`;

// =========================================
// 0. NIGHT READING MODE
// =========================================
const nightModeBtn = document.getElementById('night-mode-btn');
let isNightMode = safeGet('night_mode', false);

function applyNightMode() {
  if (isNightMode) {
    document.body.classList.add('night-mode');
    if (nightModeBtn) nightModeBtn.textContent = '☀️ Day Mode';
  } else {
    document.body.classList.remove('night-mode');
    if (nightModeBtn) nightModeBtn.textContent = '🌙 Night Mode';
  }
}
applyNightMode();

if (nightModeBtn) {
  nightModeBtn.addEventListener('click', function() {
    isNightMode = !isNightMode;
    safeSet('night_mode', isNightMode);
    applyNightMode();
  });
}

// =========================================
// 1. HOMEPAGE: Built-In Cards + Published Reader Stories
// =========================================
const storyGrid = document.getElementById('story-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const randomStoryBtn = document.getElementById('random-story-btn');

function buildCardElement(opts) {
  const card = document.createElement('article');
  card.className = 'story-card';
  card.setAttribute('data-theme', opts.themeKey);

  const visualBox = document.createElement('div');
  visualBox.className = 'card-visual';
  visualBox.innerHTML = opts.visualSvg;

  const meta = document.createElement('div');
  meta.className = 'card-meta';

  const tag = document.createElement('span');
  tag.className = 'theme-tag';
  tag.textContent = opts.themeLabel;

  const time = document.createElement('span');
  time.className = 'read-time';
  time.textContent = opts.readTime;

  meta.appendChild(tag);
  meta.appendChild(time);

  const title = document.createElement('h2');
  const titleLink = document.createElement('a');
  titleLink.href = opts.url;
  titleLink.className = 'card-title-link';
  titleLink.textContent = opts.title;
  title.appendChild(titleLink);

  const teaser = document.createElement('p');
  teaser.className = 'teaser';
  teaser.textContent = opts.teaser;

  const footer = document.createElement('div');
  footer.className = 'card-footer';

  const readLink = document.createElement('a');
  readLink.href = opts.url;
  readLink.className = 'read-icon-btn';
  readLink.title = 'Read this story';
  readLink.setAttribute('aria-label', 'Read ' + opts.title);
  readLink.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  `;

  footer.appendChild(readLink);
  card.appendChild(visualBox);
  card.appendChild(meta);
  card.appendChild(title);
  card.appendChild(teaser);
  card.appendChild(footer);
  return card;
}

if (storyGrid && typeof STORIES !== 'undefined') {
  Object.keys(STORIES).forEach(function(id) {
    const story = STORIES[id];
    storyGrid.appendChild(buildCardElement({
      themeKey: story.themeKey,
      themeLabel: story.theme,
      readTime: story.readTime,
      title: story.title,
      teaser: story.teaser,
      visualSvg: story.visualSvg,
      url: 'story.html?id=' + id
    }));
  });

  // Also load published Reader Stories from Supabase!
  if (db) {
    db.from('published_stories').select('*').order('created_at', { ascending: false })
      .then(function(res) {
        if (res.data && res.data.length > 0) {
          res.data.forEach(function(item) {
            const snippet = item.story.length > 130 ? item.story.slice(0, 127) + '...' : item.story;
            storyGrid.appendChild(buildCardElement({
              themeKey: 'reader',
              themeLabel: 'Reader Story • ' + item.display_author,
              readTime: '2 min read',
              title: item.title,
              teaser: snippet,
              visualSvg: READER_VISUAL_SVG,
              url: 'story.html?reader_id=' + item.id
            }));
          });
        }
      });
  }

  filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      filterButtons.forEach(function(btn) { btn.classList.remove('active'); });
      button.classList.add('active');

      const chosenTheme = button.getAttribute('data-theme');
      const allCards = document.querySelectorAll('.story-card');

      allCards.forEach(function(card) {
        const cardTheme = card.getAttribute('data-theme');
        if (chosenTheme === 'all' || cardTheme === chosenTheme) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  if (randomStoryBtn) {
    randomStoryBtn.addEventListener('click', function() {
      const ids = Object.keys(STORIES);
      const randomId = ids[Math.floor(Math.random() * ids.length)];
      window.location.href = 'story.html?id=' + randomId;
    });
  }
}

// =========================================
// 2. STORY READING PAGE (Built-in or Published Reader Story)
// =========================================
const storyTitleEl = document.getElementById('story-title');

if (storyTitleEl) {
  const params = new URLSearchParams(window.location.search);
  const readerId = params.get('reader_id');
  const storyId = params.get('id') || 'butterfly';
  const currentKey = readerId ? ('reader_' + readerId) : storyId;

  async function initStoryPage() {
    if (readerId && db) {
      const res = await db.from('published_stories').select('*').eq('id', readerId).maybeSingle();
      if (res.data) {
        const r = res.data;
        document.title = r.title + ' | Under the Same Sky';
        document.getElementById('story-visual').innerHTML = READER_VISUAL_SVG;
        document.getElementById('story-theme').textContent = r.topic + ' • Shared by ' + r.display_author;
        document.getElementById('story-readtime').textContent = 'Reader Story';
        storyTitleEl.textContent = r.title;

        const bodyEl = document.getElementById('story-body');
        r.story.split(/\n+/).forEach(function(line) {
          if (line.trim()) {
            const p = document.createElement('p');
            p.textContent = line.trim();
            bodyEl.appendChild(p);
          }
        });
        document.getElementById('reflection-box').style.display = 'none';
        document.getElementById('pause-thanks').textContent = 'Thanks for reading a community perspective today.';
      }
    } else if (typeof STORIES !== 'undefined') {
      const story = STORIES[storyId] || STORIES.butterfly;
      document.title = story.title + ' | Under the Same Sky';
      document.getElementById('story-visual').innerHTML = story.visualSvg;
      document.getElementById('story-theme').textContent = story.theme;
      document.getElementById('story-readtime').textContent = story.readTime;
      storyTitleEl.textContent = story.title;
      document.getElementById('story-reflection').textContent = story.reflection;
      document.getElementById('story-question').textContent = story.question;
      document.getElementById('pause-thanks').textContent = 'Thanks for pausing for ' + story.readTime.replace(' read', '') + ' today.';

      const storyBodyEl = document.getElementById('story-body');
      story.paragraphs.forEach(function(text) {
        const p = document.createElement('p');
        p.textContent = text;
        storyBodyEl.appendChild(p);
      });

      const nextStoryBox = document.getElementById('next-story-box');
      if (nextStoryBox) {
        const allIds = Object.keys(STORIES);
        const currentIndex = allIds.indexOf(storyId);
        const nextId = allIds[(currentIndex + 1) % allIds.length];
        const nextStory = STORIES[nextId];

        const label = document.createElement('span');
        label.className = 'next-label';
        label.textContent = 'Read another moment • ' + nextStory.readTime;

        const title = document.createElement('h4');
        const link = document.createElement('a');
        link.href = 'story.html?id=' + nextId;
        link.textContent = nextStory.title + ' →';
        title.appendChild(link);

        nextStoryBox.appendChild(label);
        nextStoryBox.appendChild(title);
      }
    }

    // Share Link button
    const shareBtn = document.getElementById('share-story-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function() {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function() {
            shareBtn.textContent = '✓ Link copied!';
            setTimeout(function() { shareBtn.textContent = '🔗 Share'; }, 2000);
          }).catch(function() { alert('Copy this link: ' + url); });
        } else {
          alert('Copy this link: ' + url);
        }
      });
    }

    // Shared "Made me pause" reaction
    const pauseBtn = document.getElementById('pause-btn');
    const pauseCountEl = document.getElementById('pause-count');
    let hasPaused = safeGet('user_paused_' + currentKey, false);
    let pauseCount = 0;

    if (db) {
      const pRes = await db.from('story_pauses').select('count').eq('story_id', currentKey).maybeSingle();
      if (pRes.data) pauseCount = pRes.data.count;
    }

    function updatePauseUI() {
      pauseCountEl.textContent = pauseCount;
      if (hasPaused) pauseBtn.classList.add('paused');
      else pauseBtn.classList.remove('paused');
    }
    updatePauseUI();

    pauseBtn.addEventListener('click', async function() {
      const delta = hasPaused ? -1 : 1;
      hasPaused = !hasPaused;
      safeSet('user_paused_' + currentKey, hasPaused);
      if (db) {
        const rpcRes = await db.rpc('update_pause', { p_story_id: currentKey, p_delta: delta });
        if (typeof rpcRes.data === 'number') pauseCount = rpcRes.data;
      } else {
        pauseCount = Math.max(0, pauseCount + delta);
      }
      updatePauseUI();
    });

    // Comments + Auth + Admin Delete/Restrict
    const commentList = document.getElementById('comment-list');
    const authBox = document.getElementById('comment-auth-box');
    const loggedInArea = document.getElementById('logged-in-comment-area');
    const userLabel = document.getElementById('logged-in-user-label');
    const restrictedNotice = document.getElementById('restricted-notice');
    const commentForm = document.getElementById('comment-form');

    let currentUser = null;
    let currentProfile = null;

    async function refreshUserAndComments() {
      if (!db) {
        commentList.innerHTML = '<p class="empty-comments">Connect Supabase in supabase-config.js to load live comments.</p>';
        return;
      }

      const sessionRes = await db.auth.getUser();
      currentUser = sessionRes.data ? sessionRes.data.user : null;
      currentProfile = null;

      if (currentUser) {
        const profRes = await db.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
        currentProfile = profRes.data;
        authBox.style.display = 'none';
        loggedInArea.style.display = 'block';
        const displayName = currentProfile ? currentProfile.display_name : currentUser.email;
        userLabel.textContent = 'Signed in as ' + displayName + (currentProfile && currentProfile.is_admin ? ' (Owner)' : '');

        if (currentProfile && currentProfile.is_restricted) {
          restrictedNotice.style.display = 'block';
          commentForm.style.display = 'none';
        } else {
          restrictedNotice.style.display = 'none';
          commentForm.style.display = 'flex';
        }
      } else {
        authBox.style.display = 'block';
        loggedInArea.style.display = 'none';
      }

      // Fetch comments
      const cRes = await db.from('comments').select('*').eq('story_id', currentKey).order('created_at', { ascending: true });
      const comments = cRes.data || [];
      commentList.innerHTML = '';

      if (comments.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'empty-comments';
        emptyMsg.textContent = 'No perspectives shared yet. Be the first to share how you see it.';
        commentList.appendChild(emptyMsg);
        return;
      }

      const isAdmin = currentProfile && currentProfile.is_admin;

      comments.forEach(function(comment) {
        const card = document.createElement('div');
        card.className = 'comment-card';

        const authorEl = document.createElement('strong');
        authorEl.textContent = comment.author_name;

        const msgEl = document.createElement('p');
        msgEl.textContent = comment.content;

        card.appendChild(authorEl);
        card.appendChild(msgEl);

        if (isAdmin) {
          const adminActions = document.createElement('div');
          adminActions.className = 'admin-comment-actions';

          const deleteBtn = document.createElement('button');
          deleteBtn.textContent = 'Delete';
          deleteBtn.className = 'delete-btn';
          deleteBtn.type = 'button';
          deleteBtn.addEventListener('click', async function() {
            await db.from('comments').delete().eq('id', comment.id);
            refreshUserAndComments();
          });
          adminActions.appendChild(deleteBtn);

          if (comment.user_id !== currentUser.id) {
            const restrictBtn = document.createElement('button');
            restrictBtn.textContent = 'Restrict User';
            restrictBtn.className = 'restrict-btn';
            restrictBtn.type = 'button';
            restrictBtn.addEventListener('click', async function() {
              if (confirm('Restrict ' + comment.author_name + ' from posting comments?')) {
                await db.from('profiles').update({ is_restricted: true }).eq('id', comment.user_id);
                alert(comment.author_name + ' has been restricted.');
              }
            });
            adminActions.appendChild(restrictBtn);
          }

          card.appendChild(adminActions);
        }

        commentList.appendChild(card);
      });
    }

    // Reader Sign In / Sign Up tabs
    let isSignUpMode = false;
    const tabSignIn = document.getElementById('tab-signin');
    const tabSignUp = document.getElementById('tab-signup');
    const readerNameInput = document.getElementById('reader-name');
    const readerNameLabel = document.getElementById('reader-name-label');
    const readerAuthBtn = document.getElementById('reader-auth-btn');
    const readerAuthMsg = document.getElementById('reader-auth-msg');

    tabSignIn.addEventListener('click', function() {
      isSignUpMode = false;
      tabSignIn.classList.add('active');
      tabSignUp.classList.remove('active');
      readerNameInput.style.display = 'none';
      readerNameLabel.style.display = 'none';
      readerNameInput.required = false;
      readerAuthBtn.textContent = 'Sign In';
      readerAuthMsg.textContent = '';
    });

    tabSignUp.addEventListener('click', function() {
      isSignUpMode = true;
      tabSignUp.classList.add('active');
      tabSignIn.classList.remove('active');
      readerNameInput.style.display = 'block';
      readerNameLabel.style.display = 'block';
      readerNameInput.required = true;
      readerAuthBtn.textContent = 'Create Account';
      readerAuthMsg.textContent = '';
    });

    document.getElementById('reader-auth-form').addEventListener('submit', async function(e) {
      e.preventDefault();
      if (!db) return;
      readerAuthMsg.textContent = 'Please wait...';
      const email = document.getElementById('reader-email').value.trim();
      const password = document.getElementById('reader-password').value;
      const fullName = readerNameInput.value.trim();

      const res = isSignUpMode
        ? await db.auth.signUp({ email: email, password: password, options: { data: { full_name: fullName } } })
        : await db.auth.signInWithPassword({ email: email, password: password });

      if (res.error) {
        readerAuthMsg.textContent = res.error.message;
      } else {
        readerAuthMsg.textContent = '';
        refreshUserAndComments();
      }
    });

    document.getElementById('reader-logout-btn').addEventListener('click', async function() {
      if (db) await db.auth.signOut();
      refreshUserAndComments();
    });

    commentForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      if (!db || !currentUser) return;
      const content = document.getElementById('comment-text').value.trim();
      if (!content) return;

      const authorName = currentProfile ? currentProfile.display_name : currentUser.email;
      const ins = await db.from('comments').insert({
        story_id: currentKey,
        user_id: currentUser.id,
        author_name: authorName,
        content: content
      });

      if (ins.error) {
        alert('Could not post comment: ' + ins.error.message);
      } else {
        commentForm.reset();
        refreshUserAndComments();
      }
    });

    refreshUserAndComments();
  }

  initStoryPage();
}

// =========================================
// 3. SHARE YOUR STORY PAGE (share.html)
// =========================================
const shareStoryForm = document.getElementById('share-story-form');

if (shareStoryForm) {
  const shareStatusMsg = document.getElementById('share-status-msg');

  shareStoryForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!db) {
      shareStatusMsg.textContent = 'Database not connected yet—check supabase-config.js.';
      return;
    }

    const authorName = document.getElementById('name').value.trim();
    const creditPref = document.getElementById('credit').value;
    const topic = document.getElementById('topic').value;
    const story = document.getElementById('story').value.trim();

    shareStatusMsg.textContent = 'Sending your story safely...';

    const res = await db.from('story_submissions').insert({
      author_name: authorName,
      credit_preference: creditPref,
      topic: topic,
      story: story,
      status: 'pending'
    });

    if (res.error) {
      shareStatusMsg.textContent = 'Error sending story: ' + res.error.message;
    } else {
      shareStoryForm.reset();
      shareStatusMsg.textContent = 'Thank you! Your story has been sent privately for review.';
    }
  });
}

// =========================================
// 4. PRIVATE OWNER DASHBOARD (admin.html)
// =========================================
const adminAuthBox = document.getElementById('admin-auth-box');

if (adminAuthBox) {
  const adminDashboard = document.getElementById('admin-dashboard');
  const adminAuthMsg = document.getElementById('admin-auth-msg');
  const adminTabLogin = document.getElementById('admin-tab-login');
  const adminTabSignup = document.getElementById('admin-tab-signup');
  const adminNameInput = document.getElementById('admin-name');
  const adminNameLabel = document.getElementById('admin-name-label');
  const adminAuthSubmit = document.getElementById('admin-auth-submit');
  let adminSignUpMode = false;

  adminTabLogin.addEventListener('click', function() {
    adminSignUpMode = false;
    adminTabLogin.classList.add('active');
    adminTabSignup.classList.remove('active');
    adminNameInput.style.display = 'none';
    adminNameLabel.style.display = 'none';
    adminNameInput.required = false;
    adminAuthSubmit.textContent = 'Sign In';
    adminAuthMsg.textContent = '';
  });

  adminTabSignup.addEventListener('click', function() {
    adminSignUpMode = true;
    adminTabSignup.classList.add('active');
    adminTabLogin.classList.remove('active');
    adminNameInput.style.display = 'block';
    adminNameLabel.style.display = 'block';
    adminNameInput.required = true;
    adminAuthSubmit.textContent = 'Create Owner Account';
    adminAuthMsg.textContent = '';
  });

  async function loadAdminDashboard() {
    if (!db) {
      adminAuthMsg.textContent = 'Paste your Publishable Key in supabase-config.js first!';
      return;
    }

    const userRes = await db.auth.getUser();
    const user = userRes.data ? userRes.data.user : null;

    if (!user) {
      adminAuthBox.style.display = 'block';
      adminDashboard.style.display = 'none';
      return;
    }

    const profRes = await db.from('profiles').select('*').eq('id', user.id).maybeSingle();
    const profile = profRes.data;

    if (!profile || !profile.is_admin) {
      adminAuthBox.style.display = 'block';
      adminDashboard.style.display = 'none';
      adminAuthMsg.textContent = 'Signed in as ' + user.email + ', which does not have Owner permission. Make sure this exact email was in your SQL script!';
      return;
    }

    adminAuthBox.style.display = 'none';
    adminDashboard.style.display = 'block';
    document.getElementById('admin-welcome').textContent = 'Welcome back, ' + profile.display_name;

    // 1. Load Pending Submissions
    const pendingList = document.getElementById('pending-stories-list');
    const subRes = await db.from('story_submissions').select('*').eq('status', 'pending').order('created_at', { ascending: false });
    const subs = subRes.data || [];
    pendingList.innerHTML = '';

    if (subs.length === 0) {
      pendingList.innerHTML = '<p class="empty-comments">No pending stories right now.</p>';
    } else {
      subs.forEach(function(sub) {
        const box = document.createElement('div');
        box.className = 'comment-card';

        const header = document.createElement('strong');
        const prefLabel = sub.credit_preference === 'confidential'
          ? '🔒 Keep Confidential (will publish as Anonymous)'
          : '✨ Give Credit to: ' + sub.author_name;
        header.textContent = sub.topic + ' • ' + prefLabel;

        const submittedBy = document.createElement('p');
        submittedBy.style.fontSize = '0.85rem';
        submittedBy.style.color = '#7A756D';
        submittedBy.textContent = 'Submitted name: ' + sub.author_name;

        const storyText = document.createElement('p');
        storyText.textContent = sub.story;

        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.placeholder = 'Give this story a title before publishing...';
        titleInput.value = 'A Shared Moment';

        const actions = document.createElement('div');
        actions.className = 'admin-comment-actions';
        actions.style.marginTop = '10px';

        const pubBtn = document.createElement('button');
        pubBtn.type = 'button';
        pubBtn.className = 'pause-btn';
        pubBtn.textContent = 'Publish Story';
        pubBtn.addEventListener('click', async function() {
          const finalTitle = titleInput.value.trim() || 'A Shared Moment';
          const displayAuthor = sub.credit_preference === 'confidential' ? 'Anonymous' : sub.author_name;

          const pIns = await db.from('published_stories').insert({
            display_author: displayAuthor,
            topic: sub.topic,
            title: finalTitle,
            story: sub.story
          });
          if (!pIns.error) {
            await db.from('story_submissions').update({ status: 'published' }).eq('id', sub.id);
            loadAdminDashboard();
          }
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', async function() {
          await db.from('story_submissions').delete().eq('id', sub.id);
          loadAdminDashboard();
        });

        actions.appendChild(pubBtn);
        actions.appendChild(delBtn);

        box.appendChild(header);
        box.appendChild(submittedBy);
        box.appendChild(storyText);
        box.appendChild(titleInput);
        box.appendChild(actions);
        pendingList.appendChild(box);
      });
    }

    // 2. Load Published Reader Stories
    const pubList = document.getElementById('published-stories-list');
    const pubRes = await db.from('published_stories').select('*').order('created_at', { ascending: false });
    const pubs = pubRes.data || [];
    pubList.innerHTML = '';

    if (pubs.length === 0) {
      pubList.innerHTML = '<p class="empty-comments">No reader stories published yet.</p>';
    } else {
      pubs.forEach(function(item) {
        const box = document.createElement('div');
        box.className = 'comment-card';

        const h = document.createElement('strong');
        h.textContent = item.title + ' (by ' + item.display_author + ')';

        const p = document.createElement('p');
        p.textContent = item.story.slice(0, 120) + (item.story.length > 120 ? '...' : '');

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Unpublish & Delete';
        delBtn.addEventListener('click', async function() {
          await db.from('published_stories').delete().eq('id', item.id);
          loadAdminDashboard();
        });

        box.appendChild(h);
        box.appendChild(p);
        box.appendChild(delBtn);
        pubList.appendChild(box);
      });
    }

    // 3. Load Restricted Users
    const restList = document.getElementById('restricted-users-list');
    const restRes = await db.from('profiles').select('*').eq('is_restricted', true);
    const restricted = restRes.data || [];
    restList.innerHTML = '';

    if (restricted.length === 0) {
      restList.innerHTML = '<p class="empty-comments">No restricted users.</p>';
    } else {
      restricted.forEach(function(u) {
        const box = document.createElement('div');
        box.className = 'comment-card';

        const h = document.createElement('strong');
        h.textContent = u.display_name + ' (' + u.email + ')';

        const unBtn = document.createElement('button');
        unBtn.type = 'button';
        unBtn.className = 'pause-btn';
        unBtn.style.marginTop = '8px';
        unBtn.textContent = 'Allow Again (Unrestrict)';
        unBtn.addEventListener('click', async function() {
          await db.from('profiles').update({ is_restricted: false }).eq('id', u.id);
          loadAdminDashboard();
        });

        box.appendChild(h);
        box.appendChild(document.createElement('br'));
        box.appendChild(unBtn);
        restList.appendChild(box);
      });
    }
  }

  document.getElementById('admin-auth-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!db) return;
    adminAuthMsg.textContent = 'Please wait...';
    const email = document.getElementById('admin-email').value.trim();
    const password = document.getElementById('admin-password').value;
    const fullName = adminNameInput.value.trim();

    const res = adminSignUpMode
      ? await db.auth.signUp({ email: email, password: password, options: { data: { full_name: fullName } } })
      : await db.auth.signInWithPassword({ email: email, password: password });

    if (res.error) {
      adminAuthMsg.textContent = res.error.message;
    } else {
      adminAuthMsg.textContent = '';
      loadAdminDashboard();
    }
  });

  document.getElementById('admin-logout-btn').addEventListener('click', async function() {
    if (db) await db.auth.signOut();
    loadAdminDashboard();
  });

  loadAdminDashboard();
}

// =========================================
// 5. CALM LOGO OPENING SCREEN
// =========================================
const introSplash = document.getElementById('intro-splash');

if (introSplash) {
  let skipIntro = false;
  try {
    if (sessionStorage.getItem('returning_from_subpage') === 'true') {
      skipIntro = true;
      sessionStorage.removeItem('returning_from_subpage');
    }
  } catch (e) {}

  if (skipIntro) {
    introSplash.style.display = 'none';
  } else {
    const hideSplash = function() {
      introSplash.classList.add('fade-out');
      setTimeout(function() {
        introSplash.style.display = 'none';
      }, 700);
    };

    setTimeout(hideSplash, 1700);
    introSplash.addEventListener('click', hideSplash);
  }
} else {
  try {
    sessionStorage.setItem('returning_from_subpage', 'true');
  } catch (e) {}
}