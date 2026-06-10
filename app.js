// ==========================================================================
// NeighborZip Core Javascript (Application Logic & Simulators)
// ==========================================================================

class NeighborZipApp {
    constructor() {
        // App State
        this.user = {
            name: "길동이",
            level: "실버 크루",
            mannerChips: 15000,
            isGpsVerified: true,
            isMailVerified: false,
            email: "",
            location: "서울 은평구 역촌동"
        };

        this.currentRadius = 3; // default 3km
        this.activeCategory = "all";
        this.currentMainTab = "home";
        this.selectedMeetingId = 2; // Default to '응암동 치맥 번개' for instant interactive scenario
        this.detailActiveTab = "home";

        // Preloaded Mock Data for Meetings
        this.meetings = [
            {
                id: 1,
                type: "crew",
                title: "🏃‍♂️ 불광천 모닝 러닝크루",
                desc: "매주 토요일 오전 7시, 불광천 해담는교 다리 밑에서 만나 상암까지 함께 달립니다. 초보자도 환영해요!",
                category: "운동",
                distance: 2.3, // 3km 이내
                maxMembers: 20,
                joinedMembers: 12,
                hasDeposit: false,
                price: 0,
                leader: "민수",
                imageUrl: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
            },
            {
                id: 2,
                type: "lightning",
                title: "🍗 오늘 8시 응암동 치맥 번개",
                desc: "퇴근 후 가볍게 치맥 하실 분! 노쇼 방지 디파짓이 적용된 안전한 번개 모임입니다. 선착순 마감합니다.",
                category: "맛집",
                distance: 0.8, // 1km 이내
                maxMembers: 4,
                joinedMembers: 3, // User joins to make it 4
                hasDeposit: true,
                depositAmount: 5000,
                depositStatus: "active", // active, completed, noshow_triggered
                price: 0,
                leader: "철수",
                imageUrl: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                participants: [
                    { name: "철수", role: "모임장", status: "참석", verified: true },
                    { name: "영희", role: "멤버", status: "참석", verified: true },
                    { name: "홍길동", role: "멤버", status: "대기", verified: false }, // Will be no-show
                    { name: "길동이(나)", role: "멤버", status: "참석", verified: true }
                ]
            },
            {
                id: 3,
                type: "crew",
                title: "📚 북한산 독서토론 클럽",
                desc: "한 달에 한 권씩 지정 도서를 읽고 의견을 나눕니다. 북한산 아래 아늑한 카페에서 평화롭게 진행됩니다.",
                category: "독서",
                distance: 4.5, // 5km 이내
                maxMembers: 15,
                joinedMembers: 8,
                hasDeposit: false,
                price: 0,
                leader: "지영",
                imageUrl: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)"
            },
            {
                id: 4,
                type: "class",
                title: "🎓 역촌동 나만의 향수 만들기 원데이 클래스",
                desc: "전문 조향사 이웃이 알려주는 나만의 시그니처 향수 만들기! 재료비가 포함된 유료 클래스입니다.",
                category: "교육",
                distance: 1.2, // 3km 이내
                maxMembers: 8,
                joinedMembers: 5,
                hasDeposit: false,
                price: 20000,
                leader: "예진 (조향사)",
                imageUrl: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
            },
            {
                id: 5,
                type: "lightning",
                title: "🚴 퇴근 후 자전거 라이딩 (불광천-한강)",
                desc: "시원한 강바람 맞으며 한강까지 달려요! 헬멧 착용 필수, 따릉이 참여도 대환영합니다.",
                category: "운동",
                distance: 3.1, // 5km 이내
                maxMembers: 8,
                joinedMembers: 4,
                hasDeposit: true,
                depositAmount: 5000,
                price: 0,
                leader: "성민",
                imageUrl: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)"
            }
        ];

        // Calendar Events
        this.calendarEvents = [
            {
                day: 8,
                title: "🚴 퇴근 후 자전거 라이딩",
                type: "lightning",
                time: "20:00",
                checkedIn: false
            },
            {
                day: 10, // TODAY (June 10)
                title: "🍗 오늘 8시 응암동 치맥 번개",
                type: "lightning",
                time: "20:00",
                checkedIn: false,
                meetingId: 2
            },
            {
                day: 13,
                title: "🏃‍♂️ 불광천 모닝 러닝크루",
                type: "crew",
                time: "07:00",
                checkedIn: false
            }
        ];

        // Account Books for specific meetings
        this.accountBooks = {
            2: { // 응암동 치맥 번개
                income: 200000, // 4명 회비 50,000원씩 모금
                expense: 150000,
                ledgers: [
                    { id: 1, type: "income", title: "번개 참가 회비 (4인)", amount: 200000, date: "2026-06-10 18:00" },
                    { id: 2, type: "expense", title: "구산동 치킨마루 1차 결제", amount: 150000, date: "2026-06-10 20:30", hasReceipt: true }
                ]
            },
            1: { // 불광천 모닝 러닝크루
                income: 450000,
                expense: 72000,
                ledgers: [
                    { id: 1, type: "income", title: "6월 정기 크루 회비 수납", amount: 450000, date: "2026-06-01 12:00" },
                    { id: 2, type: "expense", title: "출석 체크 보상 이온음료 구매", amount: 240000, date: "2026-06-06 09:30", hasReceipt: false },
                    { id: 3, type: "expense", title: "역촌동 '위더스 공유주방' 대여", amount: 480000, date: "2026-06-08 14:00", hasReceipt: true }
                ]
            }
        };

        // Initialize Lucide Icons on start
        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
            this.init();
        });
    }

    init() {
        this.renderFeed();
        this.renderCalendar();
        this.renderTodayEvents();
        this.renderMeetingDetail();
        this.updateUserAssets();
    }

    // ==========================================================================
    // UI Helpers
    // ==========================================================================
    switchTab(tabName) {
        this.currentMainTab = tabName;
        
        // Update Nav Menu UI
        document.querySelectorAll('.nav-item').forEach(btn => {
            if (btn.getAttribute('data-tab') === tabName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Hide/Show contents
        document.querySelectorAll('.app-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetTab = document.getElementById(`tab-${tabName}`);
        if (targetTab) {
            targetTab.classList.add('active');
        }

        // Specific Tab Actions
        if (tabName === 'calendar') {
            this.renderCalendar();
            this.renderTodayEvents();
        } else if (tabName === 'detail') {
            this.renderMeetingDetail();
        } else if (tabName === 'mypage') {
            this.updateUserAssets();
        }

        // Show/hide floating action button only on home tab
        const fab = document.getElementById('fab-create');
        if (tabName === 'home') {
            fab.classList.remove('hidden');
        } else {
            fab.classList.add('hidden');
        }
    }

    setRadius(radius) {
        this.currentRadius = radius;
        
        // Update Radius buttons active state in APP
        document.querySelectorAll('.switch-btn').forEach(btn => {
            if (parseInt(btn.getAttribute('data-radius')) === radius) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        this.renderFeed();
        this.showToast("반경 설정 변경", `탐색 반경이 ${radius}km로 변경되었습니다.`, "success");
    }

    filterCategory(category, element) {
        this.activeCategory = category;
        
        // Update Active tab styling
        document.querySelectorAll('.cat-tab').forEach(btn => {
            btn.classList.remove('active');
        });
        element.classList.add('active');

        this.renderFeed();
    }

    updateUserAssets() {
        const chipsEl = document.getElementById('user-manner-chips');
        if (chipsEl) {
            chipsEl.textContent = this.user.mannerChips.toLocaleString() + "원";
        }
    }

    showToast(title, message, type = "success") {
        const toast = document.getElementById('toast-notification');
        const iconHolder = document.getElementById('toast-icon-holder');
        const titleEl = document.getElementById('toast-title');
        const messageEl = document.getElementById('toast-message');

        titleEl.textContent = title;
        messageEl.textContent = message;

        // Custom styling/icon depending on type
        if (type === "success") {
            toast.style.borderColor = "var(--color-secondary)";
            iconHolder.innerHTML = `<i data-lucide="check-circle" style="color: var(--color-secondary);"></i>`;
        } else if (type === "warning") {
            toast.style.borderColor = "var(--color-lightning)";
            iconHolder.innerHTML = `<i data-lucide="alert-triangle" style="color: var(--color-lightning);"></i>`;
        } else if (type === "danger") {
            toast.style.borderColor = "var(--color-danger)";
            iconHolder.innerHTML = `<i data-lucide="x-circle" style="color: var(--color-danger);"></i>`;
        }
        lucide.createIcons();

        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }

    // ==========================================================================
    // Rendering Functions
    // ==========================================================================
    renderFeed() {
        const lightningList = document.getElementById('lightning-list');
        const crewList = document.getElementById('crew-list');
        const classList = document.getElementById('class-list');
        
        if (!lightningList || !crewList || !classList) return;

        lightningList.innerHTML = "";
        crewList.innerHTML = "";
        classList.innerHTML = "";

        // Filter meetings
        const filtered = this.meetings.filter(m => {
            const matchesRadius = m.distance <= this.currentRadius;
            const matchesCategory = this.activeCategory === "all" || m.type === this.activeCategory;
            return matchesRadius && matchesCategory;
        });

        let lightningCount = 0;
        let crewCount = 0;
        let classCount = 0;

        filtered.forEach(meeting => {
            const card = document.createElement('div');
            card.className = "card-item";
            card.onclick = () => {
                this.selectedMeetingId = meeting.id;
                this.detailActiveTab = "home";
                this.switchTab('detail');
            };

            const depositBadge = meeting.hasDeposit ? `<span class="deposit-badge">디파짓 5천🪙</span>` : '';
            const priceBadge = meeting.price > 0 ? `<span class="meta-right">${meeting.price.toLocaleString()}원</span>` : '<span class="meta-right text-success">무료</span>';
            const distanceText = meeting.distance < 1 ? `${meeting.distance * 1000}m` : `${meeting.distance}km`;

            card.innerHTML = `
                <div class="card-header">
                    <span class="card-tag tag-${meeting.type}">${meeting.type === 'lightning' ? '⚡ 번개' : meeting.type === 'crew' ? '🏆 크루' : '🎓 클래스'}</span>
                    <span class="card-distance">📍 ${distanceText}</span>
                </div>
                <h4 class="card-title">${meeting.title}</h4>
                <p class="card-desc">${meeting.desc}</p>
                <div class="card-meta">
                    <div class="meta-left">
                        <i data-lucide="users" style="width:14px;"></i>
                        <span>${meeting.joinedMembers} / ${meeting.maxMembers}명</span>
                        ${depositBadge}
                    </div>
                    ${priceBadge}
                </div>
            `;

            if (meeting.type === "lightning") {
                lightningList.appendChild(card);
                lightningCount++;
            } else if (meeting.type === "crew") {
                crewList.appendChild(card);
                crewCount++;
            } else if (meeting.type === "class") {
                classList.appendChild(card);
                classCount++;
            }
        });

        // Placeholder if empty
        if (lightningCount === 0) lightningList.innerHTML = `<p class="card-desc" style="text-align:center; padding:12px;">선택한 범위 내 번개가 없습니다.</p>`;
        if (crewCount === 0) crewList.innerHTML = `<p class="card-desc" style="text-align:center; padding:12px;">선택한 범위 내 정기 크루가 없습니다.</p>`;
        if (classCount === 0) classList.innerHTML = `<p class="card-desc" style="text-align:center; padding:12px;">선택한 범위 내 개설된 로컬 클래스가 없습니다.</p>`;

        lucide.createIcons();
    }

    renderCalendar() {
        const grid = document.querySelector('.calendar-grid');
        if (!grid) return;

        // Clear day cells (keep header day names)
        const dayNames = grid.querySelectorAll('.day-name');
        grid.innerHTML = "";
        dayNames.forEach(dn => grid.appendChild(dn));

        // Let's create calendar for June 2026 (starts on Monday 1st)
        // 30 days total
        const totalDays = 30;
        
        // Blank cells for Sunday start offset (June 2026 starts on Monday, so offset is 1)
        const offset = 1;
        for (let i = 0; i < offset; i++) {
            const blank = document.createElement('div');
            blank.className = "day-cell-empty";
            grid.appendChild(blank);
        }

        for (let day = 1; day <= totalDays; day++) {
            const cell = document.createElement('div');
            cell.className = "day-cell";
            cell.textContent = day;

            // Highlight Today (June 10)
            if (day === 10) {
                cell.classList.add('today');
            }

            // Check if day has event
            const event = this.calendarEvents.find(e => e.day === day);
            if (event) {
                cell.classList.add('active-day');
                const dot = document.createElement('div');
                dot.className = `day-event-dot ${event.type}`;
                cell.appendChild(dot);
                
                cell.onclick = () => {
                    this.showEventDetail(event);
                };
            }

            grid.appendChild(cell);
        }
    }

    renderTodayEvents() {
        const container = document.getElementById('today-events-container');
        if (!container) return;

        // Find today's event (June 10)
        const todayEvent = this.calendarEvents.find(e => e.day === 10);
        if (!todayEvent) {
            container.innerHTML = `<p class="card-desc" style="text-align:center;">오늘 예정된 모임 일정이 없습니다.</p>`;
            return;
        }

        const btnCheckinText = todayEvent.checkedIn ? 
            `<button class="btn-event-action completed" style="background:rgba(16,185,129,0.1); border-color:var(--color-secondary); color:var(--color-secondary); pointer-events:none;">출석 완료 ✓</button>` : 
            `<button class="btn-event-action primary" onclick="app.triggerQrCheckinDemo()">QR 출석체크 스캔</button>`;

        container.innerHTML = `
            <div class="event-schedule-card">
                <span class="event-time">⏰ ${todayEvent.time} (오늘)</span>
                <p class="event-title-p">${todayEvent.title}</p>
                <div class="event-actions">
                    <button class="btn-event-action" onclick="app.voteAttendance('yes')">참석 투표</button>
                    ${btnCheckinText}
                </div>
            </div>
        `;
    }

    showEventDetail(event) {
        this.showToast("모임 일정 정보", `[${event.time}] ${event.title}`, "success");
        if (event.meetingId) {
            this.selectedMeetingId = event.meetingId;
            this.detailActiveTab = "home";
            this.switchTab('detail');
        }
    }

    voteAttendance(status) {
        this.showToast("투표 완료", "일정에 참가를 확정하셨습니다. 당일 불참 시 노쇼 벌칙이 부과될 수 있습니다.", "success");
    }

    renderMeetingDetail() {
        const container = document.getElementById('meeting-detail-view');
        if (!container) return;

        const meeting = this.meetings.find(m => m.id === this.selectedMeetingId);
        if (!meeting) {
            container.innerHTML = `<p class="card-desc" style="text-align:center; padding: 24px;">모임을 선택해 주세요.</p>`;
            return;
        }

        // Active tab rendering
        let tabBodyHtml = "";

        if (this.detailActiveTab === "home") {
            // Member List
            let participantsHtml = "";
            if (meeting.participants) {
                participantsHtml = `
                    <div style="margin-top:12px;">
                        <h5 style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:8px;">참가자 목록 (${meeting.participants.length}명)</h5>
                        <div style="display:flex; flex-direction:column; gap:6px;">
                            ${meeting.participants.map(p => {
                                const roleBadge = p.role === "모임장" ? `<span style="background:rgba(99,102,241,0.2); color:var(--color-primary); font-size:0.55rem; padding:1px 4px; border-radius:3px; font-weight:700;">모임장</span>` : '';
                                const statusColor = p.status === "참석" ? "var(--color-secondary)" : p.status === "노쇼" ? "var(--color-danger)" : "var(--color-lightning)";
                                return `
                                    <div style="display:flex; justify-content:between; align-items:center; background:rgba(255,255,255,0.02); padding:6px 10px; border-radius:6px; font-size:0.7rem;">
                                        <div style="display:flex; align-items:center; gap:6px;">
                                            <span style="font-weight:600;">${p.name}</span>
                                            ${roleBadge}
                                            ${p.verified ? `<span style="font-size:0.55rem; color:#60a5fa; font-weight:600;">🛡️인증</span>` : ''}
                                        </div>
                                        <span style="color:${statusColor}; font-weight:bold; font-size:0.65rem;">${p.status}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }

            // Normal Deposit Info inside Detail Home
            let depositSectionHtml = "";
            if (meeting.hasDeposit) {
                let depositStateTxt = "예치 완료 (대기 중)";
                let depositBtn = `<button class="btn-join-deposit" style="background:#4b5563; cursor:default;">5,000칩 예치 완료 ✓</button>`;
                
                if (meeting.depositStatus === "noshow_triggered") {
                    depositStateTxt = "정산 완료 (노쇼 분배)";
                    depositBtn = `<button class="btn-join-deposit" style="background:var(--color-secondary); color:#000; cursor:default;">+1,666원 보상 수령 완료</button>`;
                }

                depositSectionHtml = `
                    <div class="deposit-demo-box">
                        <div class="deposit-status">
                            <span>🛡️ 내 매너칩 예치금</span>
                            <strong>${depositStateTxt}</strong>
                        </div>
                        ${depositBtn}
                    </div>
                `;
            }

            tabBodyHtml = `
                <div class="desc-box">${meeting.desc}</div>
                ${depositSectionHtml}
                ${participantsHtml}
            `;
        } else if (this.detailActiveTab === "notice") {
            tabBodyHtml = `
                <div class="event-schedule-card">
                    <span class="event-time">공지사항 • 6월 8일</span>
                    <p class="event-title-p">모임 참가 시 매너 행동 규칙 안내</p>
                    <p class="desc-box" style="margin-top:4px;">1. 모임 시작 30분 전까지 변동 사항이 있으면 꼭 알려주세요.<br>2. 무단 불참(노쇼) 시 디파짓은 자동 분배됩니다.</p>
                </div>
            `;
        } else if (this.detailActiveTab === "photo") {
            tabBodyHtml = `
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
                    <div style="aspect-ratio:1; background:linear-gradient(45deg, #1e1b4b, #312e81); border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:0.65rem; color:var(--color-text-muted);">러닝 단체샷.jpg</div>
                    <div style="aspect-ratio:1; background:linear-gradient(45deg, #0b0f19, #1e293b); border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:0.65rem; color:var(--color-text-muted);">치킨맛집 현장.png</div>
                </div>
            `;
        } else if (this.detailActiveTab === "account") {
            // Account Book info
            const book = this.accountBooks[meeting.id];
            if (!book) {
                tabBodyHtml = `
                    <p class="card-desc" style="text-align:center; padding:12px;">이 모임에는 등록된 회비 장부가 없습니다.</p>
                    <div class="ledger-actions-bar">
                        <button class="btn-ledger-add" onclick="app.initAccountBook(${meeting.id})">장부 개설하기</button>
                    </div>
                `;
            } else {
                const balance = book.income - book.expense;
                const ledgerItemsHtml = book.ledgers.map(l => {
                    const btnReceipt = l.hasReceipt ? `<button class="btn-receipt-view" onclick="app.showReceiptModal('${l.title}', ${l.amount}, '${l.date}')">영수증 보기</button>` : '';
                    return `
                        <div class="ledger-item">
                            <div class="ledger-info">
                                <span class="ledger-title">${l.title}</span>
                                <span class="ledger-date">${l.date}</span>
                            </div>
                            <div class="ledger-right">
                                <span class="ledger-amount ${l.type}">${l.type === 'income' ? '+' : '-'}${l.amount.toLocaleString()}원</span>
                                ${btnReceipt}
                            </div>
                        </div>
                    `;
                }).join('');

                // Display rental space button if it is a running crew or something similar to demonstrate space rental connection
                let spaceButtonHtml = "";
                if (meeting.id === 1) { // 불광천 러닝크루
                    spaceButtonHtml = `
                        <button class="btn-ledger-add" style="border-color:var(--color-secondary); color:var(--color-secondary);" onclick="app.openSpaceRentalModal()">🏢 제휴 모임방 예약하기</button>
                    `;
                }

                tabBodyHtml = `
                    <div class="account-summary">
                        <div class="summary-box income">
                            <span class="summary-label">총 수입 (회비)</span>
                            <span class="summary-value">${book.income.toLocaleString()}원</span>
                        </div>
                        <div class="summary-box expense">
                            <span class="summary-label">총 지출</span>
                            <span class="summary-value">${book.expense.toLocaleString()}원</span>
                        </div>
                        <div class="summary-box net">
                            <span class="summary-label">현재 잔액</span>
                            <span class="summary-value">${balance.toLocaleString()}원</span>
                        </div>
                    </div>

                    <div class="account-ledger-list">
                        <h5 style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:4px;">장부 입출력 세부내역</h5>
                        ${ledgerItemsHtml}
                    </div>

                    <div class="ledger-actions-bar">
                        <button class="btn-ledger-add" onclick="app.addExpenseSimulator(${meeting.id})">+ 지출 내역 등록</button>
                        ${spaceButtonHtml}
                    </div>
                `;
            }
        }

        const distanceText = meeting.distance < 1 ? `${meeting.distance * 1000}m` : `${meeting.distance}km`;

        container.innerHTML = `
            <div class="meeting-detail-card">
                <div class="detail-cover" style="background: ${meeting.imageUrl}">
                    <span class="card-tag tag-${meeting.type} detail-tag">${meeting.type === 'lightning' ? '⚡ 번개' : meeting.type === 'crew' ? '🏆 크루' : '🎓 클래스'}</span>
                    <h2 class="detail-title">${meeting.title}</h2>
                    <p class="detail-meta-text">📍 은평구 역촌동 (${distanceText}) • 방장: ${meeting.leader}</p>
                </div>

                <div class="detail-nav-tabs">
                    <button class="detail-nav-btn ${this.detailActiveTab === 'home' ? 'active' : ''}" onclick="app.switchDetailTab('home')">홈/정보</button>
                    <button class="detail-nav-btn ${this.detailActiveTab === 'notice' ? 'active' : ''}" onclick="app.switchDetailTab('notice')">공지</button>
                    <button class="detail-nav-btn ${this.detailActiveTab === 'photo' ? 'active' : ''}" onclick="app.switchDetailTab('photo')">사진첩</button>
                    <button class="detail-nav-btn ${this.detailActiveTab === 'account' ? 'active' : ''}" onclick="app.switchDetailTab('account')">장부💰</button>
                </div>

                <div class="detail-tab-body">
                    ${tabBodyHtml}
                </div>
            </div>
        `;
        lucide.createIcons();
    }

    switchDetailTab(subTab) {
        this.detailActiveTab = subTab;
        this.renderMeetingDetail();
    }

    initAccountBook(meetingId) {
        this.accountBooks[meetingId] = {
            income: 0,
            expense: 0,
            ledgers: []
        };
        this.renderMeetingDetail();
        this.showToast("장부 신설", "이 모임 전용 투명 회비 장부가 생성되었습니다.", "success");
    }

    // ==========================================================================
    // Interaction Modals Logic
    // ==========================================================================
    openCreateModal() {
        document.getElementById('create-modal').classList.add('active');
        this.handleTypeChange('lightning'); // reset
    }

    closeCreateModal() {
        document.getElementById('create-modal').classList.remove('active');
    }

    handleTypeChange(val) {
        const depositGroup = document.getElementById('deposit-form-group');
        const priceGroup = document.getElementById('price-form-group');

        if (val === 'lightning') {
            depositGroup.classList.remove('hidden');
            priceGroup.classList.add('hidden');
        } else if (val === 'class') {
            depositGroup.classList.add('hidden');
            priceGroup.classList.remove('hidden');
        } else {
            depositGroup.classList.add('hidden');
            priceGroup.classList.add('hidden');
        }
    }

    handleCreateMeeting(e) {
        e.preventDefault();

        const type = document.getElementById('meeting-type').value;
        const title = document.getElementById('meeting-title').value;
        const category = document.getElementById('meeting-category').value;
        const desc = document.getElementById('meeting-desc').value;
        const max = parseInt(document.getElementById('meeting-max').value);
        const dist = parseFloat(document.getElementById('meeting-distance').value);
        const useDeposit = document.getElementById('use-deposit').checked;
        const classPrice = parseInt(document.getElementById('class-price').value);

        const newId = this.meetings.length + 1;
        const gradients = [
            "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
            "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)"
        ];
        const randomGrad = gradients[Math.floor(Math.random() * gradients.length)];

        const newMeeting = {
            id: newId,
            type: type,
            title: title,
            desc: desc,
            category: category,
            distance: dist,
            maxMembers: max,
            joinedMembers: 1, // Leader joins
            hasDeposit: type === 'lightning' && useDeposit,
            price: type === 'class' ? classPrice : 0,
            leader: this.user.name,
            imageUrl: randomGrad
        };

        // If lightning with deposit, check if user has enough chips
        if (newMeeting.hasDeposit) {
            if (this.user.mannerChips < 5000) {
                this.showToast("칩 부족", "디파짓 예치를 위한 매너 칩이 부족합니다. 마이페이지에서 충전해 주세요.", "danger");
                return;
            }
            this.user.mannerChips -= 5000;
            this.updateUserAssets();
            newMeeting.joinedMembers = 1;
            newMeeting.participants = [
                { name: "길동이(나)", role: "모임장", status: "참석", verified: true }
            ];
            newMeeting.depositStatus = "active";
        }

        // Add to state
        this.meetings.unshift(newMeeting);
        
        // Add default account book if it is a crew
        if (type === 'crew') {
            this.accountBooks[newId] = {
                income: 0,
                expense: 0,
                ledgers: []
            };
        }

        this.closeCreateModal();
        this.renderFeed();
        
        // Reset form
        document.getElementById('create-meeting-form').reset();
        
        this.showToast("모임 개설 성공!", `'${title}' 모임이 개설되었습니다.`, "success");
    }

    // QR Code Checkin Modal Simulator
    closeQrModal() {
        document.getElementById('qr-modal').classList.remove('active');
    }

    // Digital Receipt Modal
    showReceiptModal(shopName, amount, date) {
        document.getElementById('receipt-shop-name').textContent = shopName;
        document.getElementById('receipt-date').textContent = date;
        
        // Simulate items based on shop name
        const itemsList = document.getElementById('receipt-items-list');
        itemsList.innerHTML = "";

        let subtotal = Math.round(amount / 1.1);
        let vat = amount - subtotal;

        if (shopName.includes("치킨")) {
            itemsList.innerHTML = `
                <div class="receipt-row"><span>후라이드 치킨 x 3</span><span>54,000원</span></div>
                <div class="receipt-row"><span>양념 치킨 x 2</span><span>38,000원</span></div>
                <div class="receipt-row"><span>생맥주 500cc x 12</span><span>58,000원</span></div>
            `;
        } else if (shopName.includes("공유주방")) {
            itemsList.innerHTML = `
                <div class="receipt-row"><span>주방 대여 3시간 (할인 적용)</span><span>48,000원</span></div>
            `;
        } else {
            itemsList.innerHTML = `
                <div class="receipt-row"><span>모임 공동 경비/재료비</span><span>${subtotal.toLocaleString()}원</span></div>
            `;
        }

        document.getElementById('receipt-subtotal').textContent = subtotal.toLocaleString() + "원";
        document.getElementById('receipt-vat').textContent = vat.toLocaleString() + "원";
        document.getElementById('receipt-total').textContent = amount.toLocaleString() + "원";

        document.getElementById('receipt-modal').classList.add('active');
    }

    closeReceiptModal() {
        document.getElementById('receipt-modal').classList.remove('active');
    }

    // Mail Certification Modal
    openMailCertModal() {
        document.getElementById('mail-modal').classList.add('active');
        document.getElementById('mail-step-1').classList.remove('hidden');
        document.getElementById('mail-step-2').classList.add('hidden');
    }

    closeMailModal() {
        document.getElementById('mail-modal').classList.remove('active');
    }

    sendMailCode() {
        const mailInput = document.getElementById('cert-email-input').value;
        if (!mailInput || !mailInput.includes('@')) {
            this.showToast("이메일 형식 오류", "올바른 이메일 주소를 입력해 주세요.", "danger");
            return;
        }
        this.user.email = mailInput;
        
        // Switch view to verification code input
        document.getElementById('mail-step-1').classList.add('hidden');
        document.getElementById('mail-step-2').classList.remove('hidden');
        this.showToast("인증메일 발송", "6자리 인증 코드가 전송되었습니다.", "success");
    }

    verifyMailCode() {
        const codeInput = document.getElementById('cert-code-input').value;
        if (codeInput !== "777777") {
            this.showToast("인증 실패", "인증 코드가 일치하지 않습니다. (데모 코드: 777777)", "danger");
            return;
        }

        this.user.isMailVerified = true;
        
        // Update 마이페이지 UI status
        document.getElementById('mail-status-text').innerHTML = `<strong class="text-success">${this.user.email.split('@')[1]}</strong> 소속 인증 완료 ✓`;
        const btn = document.querySelector('#cert-mail .btn-cert-action');
        if (btn) {
            btn.textContent = "인증 완료";
            btn.className = "btn-cert-action completed";
            btn.onclick = null;
        }

        // Add verification badge in level tag or profile
        this.user.level = "인증 크루 🛡️";
        document.querySelector('.tag-level').textContent = this.user.level;

        this.closeMailModal();
        this.showToast("소속 인증 완료", "직장/학교 소속 인증 마크가 프로필에 추가되었습니다.", "success");
    }

    // Space Rental Modal
    openSpaceRentalModal() {
        document.getElementById('rental-modal').classList.add('active');
    }

    closeRentalModal() {
        document.getElementById('rental-modal').classList.remove('active');
    }

    rentSpace(spaceName, pricePerHour, hours) {
        const totalCost = pricePerHour * hours;
        
        // Insert into group 1 (Running crew) ledger
        const crewBook = this.accountBooks[1];
        if (crewBook) {
            crewBook.expense += totalCost;
            crewBook.ledgers.push({
                id: crewBook.ledgers.length + 1,
                type: "expense",
                title: `${spaceName} ${hours}시간 대여`,
                amount: totalCost,
                date: "2026-06-10 16:40",
                hasReceipt: true
            });
        }

        // Compute Platform commission (10%)
        const platformCommission = Math.round(totalCost * 0.1);

        this.closeRentalModal();
        this.renderMeetingDetail();
        
        // Direct simulation info popup in controller area / alert
        this.showToast("공간 예약 성공", `${spaceName} ${hours}시간 예약 완료 (모임 회비 차감: ${totalCost.toLocaleString()}원)`, "success");
        
        // Force highlight Scenario 5 showing system commission
        this.showToast("플랫폼 수수료 발생", `로컬 스페이스 중개 수수료 10% (${platformCommission.toLocaleString()}원)가 플랫폼에 적립되었습니다.`, "success");
    }

    // Other settings
    chargeChips() {
        this.user.mannerChips += 10000;
        this.updateUserAssets();
        this.showToast("매너 칩 충전 완료", "10,000 매너 칩이 충전되었습니다.", "success");
    }

    triggerGpsCert() {
        this.showToast("GPS 인증", "GPS 위치를 확인하고 있습니다...", "success");
        setTimeout(() => {
            this.user.isGpsVerified = true;
            document.getElementById('gps-status-text').textContent = "인증 시간: 2026-06-10 (역촌동)";
            this.showToast("주민 인증 완료", "현재 거주지(역촌동) GPS 인증이 완료되었습니다.", "success");
        }, 1000);
    }

    subscribePremium() {
        this.showToast("구독 서비스 신청", "모임장 크루 플러스 프리미엄 구독이 신청되었습니다. (첫 달 무료)", "success");
    }

    downloadAdCoupon(shopName) {
        this.showToast("쿠폰 다운로드 완료", `[${shopName}] 이웃집 단독 1+1 쿠폰이 마이페이지 쿠폰함에 발급되었습니다.`, "success");
    }

    // ==========================================================================
    // DEMO CONTROLLER SCENARIOS (RIGHT PANEL ACTIONS)
    // ==========================================================================
    
    // Scenario 1: Radius Explorer
    triggerRadiusDemo(radius) {
        this.switchTab('home');
        this.setRadius(radius);
    }

    // Scenario 2: QR Check-in Simulation
    triggerQrCheckinDemo() {
        this.switchTab('calendar');
        
        const qrModal = document.getElementById('qr-modal');
        const scannerText = document.getElementById('scanner-status-text');
        
        qrModal.classList.add('active');
        scannerText.innerHTML = `<i data-lucide="loader" class="spin-icon"></i> QR 코드를 인식하고 있습니다...`;
        lucide.createIcons();

        setTimeout(() => {
            scannerText.innerHTML = `<span class="text-success"><i data-lucide="check" style="vertical-align: middle;"></i> 스캔 성공! 출석 처리 중...</span>`;
            lucide.createIcons();
            
            setTimeout(() => {
                qrModal.classList.remove('active');
                
                // Update Today's Event to CheckedIn
                const todayEvent = this.calendarEvents.find(e => e.day === 10);
                if (todayEvent) {
                    todayEvent.checkedIn = true;
                    this.renderTodayEvents();
                    
                    // Increment crew joined member logic or reward
                    this.user.mannerChips += 500; // Attend reward!
                    this.updateUserAssets();
                    
                    this.showToast("출석 체크 성공 🎉", "현장 출석 확인 완료! 출석 보상으로 500 매너칩이 지급되었습니다.", "success");
                }
            }, 1000);
        }, 1800);
    }

    // Scenario 3: NO-SHOW DEPOSIT EXPLOSION ANIMATION
    triggerNoShowDemo() {
        // Force Switch to Detail Page of '응암동 치맥 번개'
        this.selectedMeetingId = 2; // 치맥 번개
        this.detailActiveTab = "home";
        this.switchTab('detail');

        const meeting = this.meetings.find(m => m.id === 2);
        if (!meeting) return;

        if (meeting.depositStatus === "noshow_triggered") {
            this.showToast("시뮬레이션 완료 상태", "이미 노쇼 처리 및 분배 시뮬레이션이 완료되었습니다.", "warning");
            return;
        }

        // Triggering Scenario
        this.showToast("노쇼 발생 감지!", "치맥 번개 시간인 20:00에 '홍길동' 회원이 연락두절 상태(No-Show)로 확인되었습니다.", "warning");

        setTimeout(() => {
            this.showToast("디파짓 몰수 & 분배", "노쇼 회원의 예치금 5,000원이 참가자 3명에게 분배됩니다. (1인당 +1,666칩)", "danger");
            
            // Start Coin Shower animation
            this.startCoinShowerAnimation();

            // State Update
            meeting.depositStatus = "noshow_triggered";
            if (meeting.participants) {
                const hong = meeting.participants.find(p => p.name === "홍길동");
                if (hong) hong.status = "노쇼";
            }

            // Animate user chips increment
            const startChips = this.user.mannerChips;
            const endChips = startChips + 1666;
            this.user.mannerChips = endChips;
            
            // Re-render
            this.renderMeetingDetail();
            this.updateUserAssets();

            // Count Up animation
            let current = startChips;
            const step = 50;
            const chipsEl = document.getElementById('user-manner-chips');
            
            const timer = setInterval(() => {
                current += step;
                if (current >= endChips) {
                    current = endChips;
                    clearInterval(timer);
                }
                if (chipsEl) {
                    chipsEl.textContent = current.toLocaleString() + "원";
                }
            }, 20);

        }, 2000);
    }

    startCoinShowerAnimation() {
        const container = document.getElementById('coin-layer');
        if (!container) return;

        const maxCoins = 25;
        
        // Define starting position (e.g. center of the screen) and ending position (where the user chips counter is)
        // Let's approximate mobile mockup screen coordinate inside layout
        const phoneEl = document.querySelector('.smartphone-frame');
        const phoneRect = phoneEl.getBoundingClientRect();
        
        // Target: Smartphone user manner chip label position or relative screen coordinate
        // In mobile view tab 'mypage' or top-right, but for dramatic effect, we make them fly towards the smartphone frame
        const startX = window.innerWidth / 2;
        const startY = window.innerHeight / 2;

        const targetX = phoneRect.left + (phoneRect.width / 2);
        const targetY = phoneRect.top + (phoneRect.height / 2) - 50;

        for (let i = 0; i < maxCoins; i++) {
            setTimeout(() => {
                const coin = document.createElement('div');
                coin.className = "flying-coin";
                coin.textContent = "🪙";

                // Random intermediate curvature
                const midX = startX + (Math.random() - 0.5) * 300;
                const midY = startY - Math.random() * 200 - 100;

                // Random delay/duration per coin
                coin.style.setProperty('--start-x', `${startX}px`);
                coin.style.setProperty('--start-y', `${startY}px`);
                coin.style.setProperty('--mid-x', `${midX}px`);
                coin.style.setProperty('--mid-y', `${midY}px`);
                coin.style.setProperty('--target-x', `${targetX}px`);
                coin.style.setProperty('--target-y', `${targetY}px`);

                container.appendChild(coin);

                // Clean up coin element after animation
                coin.addEventListener('animationend', () => {
                    coin.remove();
                });
            }, i * 60);
        }
    }

    // Scenario 4: Account Book demo helper
    triggerAccountBookDemo() {
        this.selectedMeetingId = 2; // 응암동 치맥 번개
        this.detailActiveTab = "account";
        this.switchTab('detail');
        this.showToast("장부 탐색", "응암동 치맥 번개의 총 수입 및 지출 현황입니다.", "success");
    }

    triggerAddExpenseDemo() {
        this.selectedMeetingId = 2;
        this.detailActiveTab = "account";
        this.switchTab('detail');

        this.addExpenseSimulator(2);
    }

    addExpenseSimulator(meetingId) {
        const book = this.accountBooks[meetingId];
        if (!book) return;

        // Simulate adding chicken restaurant drink expense
        const newExpenseAmount = 18000;
        const newExpenseTitle = "2차 노래방 맥주 추가 결제";
        const dateStr = "2026-06-10 22:45";

        book.expense += newExpenseAmount;
        book.ledgers.push({
            id: book.ledgers.length + 1,
            type: "expense",
            title: newExpenseTitle,
            amount: newExpenseAmount,
            date: dateStr,
            hasReceipt: false
        });

        this.renderMeetingDetail();
        this.showToast("장부 내역 추가", `지출 내역 [${newExpenseTitle} - ${newExpenseAmount.toLocaleString()}원]이 등록되었습니다.`, "success");
    }

    // Scenario 5: Local Space rental trigger
    triggerSpaceRentalDemo() {
        // Open Running Crew (id=1) which has space rental button
        this.selectedMeetingId = 1;
        this.detailActiveTab = "account";
        this.switchTab('detail');
        
        this.openSpaceRentalModal();
    }
}

// Global App Instance
const app = new NeighborZipApp();
window.app = app;
