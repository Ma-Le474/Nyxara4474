// 移动端菜单切换
function toggleMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.getElementById('mobileMenu');
    
    menuButton.classList.toggle('active');
    mobileMenu.classList.toggle('active');
}

// 星空粒子效果
function createStars() {
    const stars = document.querySelector('.stars');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 2;
        const duration = Math.random() * 3 + 2;
        
        star.style.position = 'absolute';
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.background = '#ffffff';
        star.style.borderRadius = '50%';
        star.style.animation = `twinkle ${duration}s infinite alternate`;
        star.style.opacity = Math.random() * 0.8 + 0.2;
        
        stars.appendChild(star);
    }
}

// 平滑滚动
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 滚动到测试卷区域
function scrollToTest() {
    const testSection = document.getElementById('test');
    if (testSection) {
        window.scrollTo({
            top: testSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// 滑动条值实时更新
function initSliders() {
    const sliders = document.querySelectorAll('.slider');
    
    sliders.forEach(slider => {
        const valueDisplay = slider.nextElementSibling;
        if (valueDisplay && valueDisplay.classList.contains('slider-value')) {
            slider.addEventListener('input', function() {
                valueDisplay.textContent = this.value;
            });
        }
    });
    
    // 评分滑块
    const ratingSliders = document.querySelectorAll('.rating-slider');
    ratingSliders.forEach(slider => {
        const valueDisplay = slider.nextElementSibling.nextElementSibling;
        if (valueDisplay && valueDisplay.classList.contains('rating-value')) {
            slider.addEventListener('input', function() {
                valueDisplay.textContent = this.value;
            });
        }
    });
}

// 多选框最大选择限制
function initMultiSelect() {
    const checkboxes = document.querySelectorAll('.multi-select');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const name = this.name;
            const max = parseInt(this.dataset.max) || Infinity;
            const checkedBoxes = document.querySelectorAll(`input[name="${name}"]:checked`);
            
            if (checkedBoxes.length > max) {
                this.checked = false;
                alert(`最多只能选择 ${max} 项`);
            }
        });
    });
}

// 排序题拖拽功能
function initSortableLists() {
    const sortableLists = document.querySelectorAll('.sortable-list');
    
    sortableLists.forEach(list => {
        let draggedItem = null;
        
        list.addEventListener('touchstart', function(e) {
            if (e.target.classList.contains('sortable-item')) {
                draggedItem = e.target;
                setTimeout(() => {
                    e.target.style.opacity = '0.5';
                }, 0);
            }
        });
        
        list.addEventListener('touchend', function(e) {
            if (e.target.classList.contains('sortable-item')) {
                e.target.style.opacity = '1';
                draggedItem = null;
            }
        });
        
        list.addEventListener('dragover', function(e) {
            e.preventDefault();
        });
        
        list.addEventListener('dragenter', function(e) {
            if (e.target.classList.contains('sortable-item')) {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.backgroundColor = 'rgba(106, 13, 173, 0.3)';
            }
        });
        
        list.addEventListener('dragleave', function(e) {
            if (e.target.classList.contains('sortable-item')) {
                e.target.style.transform = 'scale(1)';
                e.target.style.backgroundColor = 'rgba(26, 26, 46, 0.7)';
            }
        });
        
        list.addEventListener('drop', function(e) {
            e.preventDefault();
            if (e.target.classList.contains('sortable-item')) {
                e.target.style.transform = 'scale(1)';
                e.target.style.backgroundColor = 'rgba(26, 26, 46, 0.7)';
                
                if (draggedItem !== e.target) {
                    const children = Array.from(list.children);
                    const draggedIndex = children.indexOf(draggedItem);
                    const targetIndex = children.indexOf(e.target);
                    
                    if (draggedIndex < targetIndex) {
                        list.insertBefore(draggedItem, e.target.nextSibling);
                    } else {
                        list.insertBefore(draggedItem, e.target);
                    }
                }
            }
        });
    });
}

// 名人特质数据库
const celebrities = {
    // 国外名人
    foreign: [
        { name: "埃隆·马斯克", scores: [9, 7, 6, 8, 9], type: "理性型", country: "foreign" },
        { name: "沃伦·巴菲特", scores: [8, 8, 7, 7, 9], type: "理性型", country: "foreign" },
        { name: "史蒂夫·乔布斯", scores: [8, 9, 6, 8, 8], type: "创意型", country: "foreign" },
        { name: "奥普拉·温弗瑞", scores: [7, 8, 9, 8, 8], type: "情感型", country: "foreign" },
        { name: "坂本龙一", scores: [6, 9, 7, 9, 8], type: "创意型", country: "foreign" },
        { name: "爱因斯坦", scores: [7, 6, 7, 9, 8], type: "理性型", country: "foreign" },
        { name: "贝多芬", scores: [6, 7, 8, 9, 7], type: "创意型", country: "foreign" },
        { name: "达·芬奇", scores: [8, 8, 7, 9, 9], type: "创意型", country: "foreign" },
        { name: "玛丽·居里", scores: [8, 7, 6, 8, 8], type: "理性型", country: "foreign" },
        { name: "马丁·路德·金", scores: [7, 6, 9, 8, 8], type: "情感型", country: "foreign" },
        { name: "比尔·盖茨", scores: [9, 8, 7, 7, 9], type: "理性型", country: "foreign" },
        { name: "迈克尔·乔丹", scores: [8, 7, 8, 7, 9], type: "行动型", country: "foreign" },
        { name: "莫扎特", scores: [6, 7, 8, 9, 7], type: "创意型", country: "foreign" },
        { name: "莎士比亚", scores: [7, 6, 9, 9, 8], type: "创意型", country: "foreign" },
        { name: "甘地", scores: [6, 7, 9, 8, 7], type: "情感型", country: "foreign" },
        { name: "牛顿", scores: [9, 6, 6, 9, 8], type: "理性型", country: "foreign" },
        { name: "特斯拉", scores: [9, 7, 6, 8, 9], type: "理性型", country: "foreign" },
        { name: "卓别林", scores: [7, 8, 8, 8, 7], type: "创意型", country: "foreign" }
    ],
    // 国内名人
    domestic: [
        { name: "梁思成", scores: [8, 7, 8, 9, 8], type: "理性型", country: "domestic" },
        { name: "林徽因", scores: [6, 8, 9, 9, 8], type: "情感型", country: "domestic" },
        { name: "鲁迅", scores: [7, 6, 7, 9, 8], type: "理性型", country: "domestic" },
        { name: "梅兰芳", scores: [7, 8, 8, 8, 8], type: "创意型", country: "domestic" },
        { name: "王小波", scores: [7, 6, 7, 8, 7], type: "创意型", country: "domestic" },
        { name: "钱学森", scores: [9, 8, 7, 8, 9], type: "理性型", country: "domestic" },
        { name: "杨绛", scores: [7, 8, 9, 9, 8], type: "情感型", country: "domestic" },
        { name: "齐白石", scores: [6, 7, 8, 9, 7], type: "创意型", country: "domestic" },
        { name: "周恩来", scores: [8, 8, 9, 8, 9], type: "情感型", country: "domestic" },
        { name: "华罗庚", scores: [9, 6, 6, 8, 8], type: "理性型", country: "domestic" },
        { name: "李清照", scores: [6, 7, 9, 9, 7], type: "情感型", country: "domestic" },
        { name: "徐悲鸿", scores: [7, 7, 8, 9, 7], type: "创意型", country: "domestic" }
    ]
};

// 计算欧几里得距离
function calculateDistance(userScores, celebrityScores) {
    let sum = 0;
    for (let i = 0; i < userScores.length; i++) {
        sum += Math.pow(userScores[i] - celebrityScores[i], 2);
    }
    return Math.sqrt(sum);
}

// 计算用户5维度得分
function calculateUserScores(answers) {
    // 初始化得分
    let scores = [0, 0, 0, 0, 0]; // 轨道参数、地质成分、磁场强度、星云光谱、综合原型
    let weights = [0, 0, 0, 0, 0]; // 各维度权重
    
    // 轨道参数（现实理性）相关题目
    const orbitQuestions = [
        { q: 'q1', weight: 3 },
        { q: 'q2', weight: 2 },
        { q: 'q3', weight: 3 },
        { q: 'q4', weight: 3 },
        { q: 'q5', weight: 2 },
        { q: 'q6', weight: 3 },
        { q: 'q7', weight: 2 },
        { q: 'q8', weight: 3 },
        { q: 'q9', weight: 2 },
        { q: 'q10', weight: 2 }
    ];
    
    // 地质成分（生活细节）相关题目
    const geologyQuestions = [
        { q: 'q11', weight: 2 },
        { q: 'q12', weight: 2 },
        { q: 'q13', weight: 2 },
        { q: 'q14', weight: 2 },
        { q: 'q15', weight: 2 },
        { q: 'q16', weight: 1 },
        { q: 'q17', weight: 2 },
        { q: 'q18', weight: 2 },
        { q: 'q19', weight: 2 },
        { q: 'q20', weight: 1 },
        { q: 'q21', weight: 2 },
        { q: 'q22', weight: 1 }
    ];
    
    // 磁场强度（情感模式）相关题目
    const magneticQuestions = [
        { q: 'q23', weight: 3 },
        { q: 'q24', weight: 2 },
        { q: 'q25', weight: 3 },
        { q: 'q26', weight: 2 },
        { q: 'q27', weight: 2 },
        { q: 'q28', weight: 2 },
        { q: 'q29', weight: 2 },
        { q: 'q30', weight: 2 },
        { q: 'q31', weight: 2 },
        { q: 'q32', weight: 3 }
    ];
    
    // 星云光谱（精神共鸣）相关题目
    const spectrumQuestions = [
        { q: 'q33', weight: 3 },
        { q: 'q34', weight: 2 },
        { q: 'q35', weight: 2 },
        { q: 'q36', weight: 1 },
        { q: 'q37', weight: 2 },
        { q: 'q38', weight: 2 },
        { q: 'q39', weight: 1 },
        { q: 'q40', weight: 2 },
        { q: 'q44', weight: 3 },
        { q: 'q45', weight: 3 }
    ];
    
    // 综合原型（整体倾向）相关题目
    const prototypeQuestions = [
        { q: 'q4', weight: 2 },
        { q: 'q10', weight: 2 },
        { q: 'q18', weight: 1 },
        { q: 'q23', weight: 2 },
        { q: 'q32', weight: 2 },
        { q: 'q33', weight: 3 },
        { q: 'q41', weight: 3 },
        { q: 'q42', weight: 3 },
        { q: 'q43', weight: 3 }
    ];
    
    // 计算轨道参数得分
    orbitQuestions.forEach(item => {
        const answer = answers[item.q];
        if (answer) {
            // 根据答案类型计算得分
            let score = 5; // 默认得分
            if (typeof answer === 'string') {
                // 单选题
                switch(item.q) {
                    case 'q1':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 3;
                        break;
                    case 'q6':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 3;
                        break;
                    case 'q7':
                        score = answer === 'A' ? 8 : answer === 'B' ? 7 : answer === 'C' ? 5 : 3;
                        break;
                    case 'q8':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 6;
                        break;
                }
            } else if (Array.isArray(answer)) {
                // 多选题
                score = 5 + answer.length * 1;
            } else if (typeof answer === 'object') {
                // 滑动条题
                let total = 0;
                let count = 0;
                for (let key in answer) {
                    total += parseInt(answer[key]);
                    count++;
                }
                score = Math.round(total / count / 10);
            } else if (typeof answer === 'string' && answer.length > 1) {
                // 排序题
                score = 5 + (answer.length - 3);
            } else {
                // 评分题
                score = parseInt(answer);
            }
            scores[0] += score * item.weight;
            weights[0] += item.weight;
        }
    });
    
    // 计算地质成分得分
    geologyQuestions.forEach(item => {
        const answer = answers[item.q];
        if (answer) {
            let score = 5;
            if (typeof answer === 'string') {
                switch(item.q) {
                    case 'q11':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 3;
                        break;
                    case 'q13':
                        score = answer === 'A' ? 8 : answer === 'B' ? 7 : answer === 'C' ? 6 : 5;
                        break;
                    case 'q15':
                        score = answer === 'A' ? 8 : answer === 'B' ? 6 : answer === 'C' ? 9 : 7;
                        break;
                    case 'q19':
                        score = answer === 'A' ? 6 : answer === 'B' ? 8 : answer === 'C' ? 7 : 5;
                        break;
                    case 'q20':
                        score = answer === 'A' ? 5 : answer === 'B' ? 8 : answer === 'C' ? 7 : 6;
                        break;
                    case 'q21':
                        score = answer === 'A' ? 8 : answer === 'B' ? 7 : answer === 'C' ? 6 : 5;
                        break;
                }
            } else if (Array.isArray(answer)) {
                score = 5 + answer.length * 0.5;
            } else if (typeof answer === 'string' && answer.length > 1) {
                score = 5 + (answer.length - 2);
            } else {
                score = parseInt(answer);
            }
            scores[1] += score * item.weight;
            weights[1] += item.weight;
        }
    });
    
    // 计算磁场强度得分
    magneticQuestions.forEach(item => {
        const answer = answers[item.q];
        if (answer) {
            let score = 5;
            if (typeof answer === 'string') {
                switch(item.q) {
                    case 'q24':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 4;
                        break;
                    case 'q25':
                        score = answer === 'A' ? 6 : answer === 'B' ? 8 : answer === 'C' ? 4 : 7;
                        break;
                    case 'q28':
                        score = answer === 'A' ? 3 : answer === 'B' ? 5 : answer === 'C' ? 7 : 9;
                        break;
                    case 'q29':
                        score = answer === 'A' ? 6 : answer === 'B' ? 8 : answer === 'C' ? 4 : 5;
                        break;
                    case 'q30':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 6 : 4;
                        break;
                }
            } else if (Array.isArray(answer)) {
                score = 5 + answer.length * 1;
            } else if (typeof answer === 'string' && answer.length > 1) {
                score = 5 + (answer.length - 3);
            } else {
                score = parseInt(answer);
            }
            scores[2] += score * item.weight;
            weights[2] += item.weight;
        }
    });
    
    // 计算星云光谱得分
    spectrumQuestions.forEach(item => {
        const answer = answers[item.q];
        if (answer) {
            let score = 5;
            if (typeof answer === 'string') {
                switch(item.q) {
                    case 'q35':
                        score = answer === 'A' ? 8 : answer === 'B' ? 6 : answer === 'C' ? 7 : 5;
                        break;
                    case 'q38':
                        score = answer === 'A' ? 7 : answer === 'B' ? 6 : answer === 'C' ? 5 : 8;
                        break;
                    case 'q39':
                        score = answer === 'A' ? 8 : answer === 'B' ? 7 : answer === 'C' ? 5 : 6;
                        break;
                    case 'q40':
                        score = answer === 'A' ? 8 : answer === 'B' ? 6 : answer === 'C' ? 4 : 5;
                        break;
                    case 'q44':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 5 : 3;
                        break;
                    case 'q45':
                        score = answer === 'A' ? 8 : answer === 'B' ? 7 : answer === 'C' ? 6 : 9;
                        break;
                }
            } else if (Array.isArray(answer)) {
                score = 5 + answer.length * 1;
            } else if (typeof answer === 'object') {
                let total = 0;
                let count = 0;
                for (let key in answer) {
                    total += parseInt(answer[key]);
                    count++;
                }
                score = Math.round(total / count / 10);
            } else if (typeof answer === 'string' && answer.length > 1) {
                score = 5 + (answer.length - 4);
            }
            scores[3] += score * item.weight;
            weights[3] += item.weight;
        }
    });
    
    // 计算综合原型得分
    prototypeQuestions.forEach(item => {
        const answer = answers[item.q];
        if (answer) {
            let score = 5;
            if (typeof answer === 'string' && answer.length > 1) {
                score = 5 + (answer.length - 3);
            } else if (typeof answer === 'object') {
                let total = 0;
                let count = 0;
                for (let key in answer) {
                    total += parseInt(answer[key]);
                    count++;
                }
                score = Math.round(total / count / 10);
            } else if (typeof answer === 'string') {
                switch(item.q) {
                    case 'q41':
                        score = answer === 'A' ? 9 : answer === 'B' ? 6 : answer === 'C' ? 7 : 8;
                        break;
                    case 'q42':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 6 : 4;
                        break;
                    case 'q43':
                        score = answer === 'A' ? 9 : answer === 'B' ? 7 : answer === 'C' ? 4 : 6;
                        break;
                }
            } else {
                score = parseInt(answer) || 5;
            }
            scores[4] += score * item.weight;
            weights[4] += item.weight;
        }
    });
    
    // 归一化得分到1-10分
    for (let i = 0; i < scores.length; i++) {
        if (weights[i] > 0) {
            scores[i] = Math.min(10, Math.max(1, Math.round(scores[i] / weights[i])));
        } else {
            scores[i] = 5;
        }
    }
    
    return scores;
}

// 匹配名人
function matchCelebrities(userScores) {
    // 计算所有名人的距离
    let allCelebrities = [...celebrities.foreign, ...celebrities.domestic];
    
    allCelebrities.forEach(celebrity => {
        celebrity.distance = calculateDistance(userScores, celebrity.scores);
        // 计算匹配度
        celebrity.matchScore = Math.round((1 - celebrity.distance / Math.sqrt(5 * Math.pow(9, 2))) * 100);
    });
    
    // 按距离排序
    allCelebrities.sort((a, b) => a.distance - b.distance);
    
    // 筛选国外和国内名人
    const foreignCelebrities = allCelebrities.filter(c => c.country === 'foreign').slice(0, 10);
    const domesticCelebrities = allCelebrities.filter(c => c.country === 'domestic').slice(0, 10);
    
    // 取前3国外和前2国内
    let selectedCelebrities = [
        ...foreignCelebrities.slice(0, 3),
        ...domesticCelebrities.slice(0, 2)
    ];
    
    // 多样性检查
    const types = new Set(selectedCelebrities.map(c => c.type));
    
    // 如果类型单一，补充其他类型
    if (types.size < 2) {
        // 找出不同类型的名人
        const otherTypeCelebrities = allCelebrities.filter(c => !types.has(c.type));
        if (otherTypeCelebrities.length > 0) {
            // 替换最后一个名人
            selectedCelebrities.pop();
            selectedCelebrities.push(otherTypeCelebrities[0]);
        }
    }
    
    // 确保有情感型和理性型（如果用户得分支持）
    const hasEmotional = selectedCelebrities.some(c => c.type === '情感型');
    const hasRational = selectedCelebrities.some(c => c.type === '理性型');
    
    if (userScores[2] >= 6 && !hasEmotional) {
        // 用户情感得分高，需要情感型名人
        const emotionalCelebrities = allCelebrities.filter(c => c.type === '情感型');
        if (emotionalCelebrities.length > 0) {
            selectedCelebrities.pop();
            selectedCelebrities.push(emotionalCelebrities[0]);
        }
    }
    
    if (userScores[0] >= 6 && !hasRational) {
        // 用户理性得分高，需要理性型名人
        const rationalCelebrities = allCelebrities.filter(c => c.type === '理性型');
        if (rationalCelebrities.length > 0) {
            selectedCelebrities.pop();
            selectedCelebrities.push(rationalCelebrities[0]);
        }
    }
    
    return selectedCelebrities;
}

// 生成特质分析
function generateTraitAnalysis(celebrities) {
    // 生成共享特质
    const traits = {
        '埃隆·马斯克': {
            shared: ['理性决策', '目标导向', '抗压性'],
            behaviors: ['用数据说话', '讨厌低效', '持续学习'],
            reason: '你重视效率和结果，欣赏清晰的逻辑'
        },
        '奥普拉·温弗瑞': {
            shared: ['情感深度', '善于沟通', '赋能他人'],
            behaviors: ['深度倾听', '用肯定表达关心'],
            reason: '你需要情感共鸣，重视沟通质量'
        },
        '坂本龙一': {
            shared: ['审美敏感', '享受安静', '深度专注'],
            behaviors: ['早起创作', '重视细节', '需要独处时间'],
            reason: '你欣赏静谧中的深度，不喜喧闹'
        },
        '梁思成': {
            shared: ['系统思维', '严谨理性', '长期坚持'],
            behaviors: ['严格时间管理', '逆境中不放弃'],
            reason: '理性中带家国情怀，专业中见人品'
        },
        '林徽因': {
            shared: ['艺术敏感', '平衡优雅', '社交智慧'],
            behaviors: ['善于创造美好氛围', '在约束中优雅'],
            reason: '现代独立女性+传统优雅的结合'
        },
        '沃伦·巴菲特': {
            shared: ['长期主义', '理性分析', '稳健决策'],
            behaviors: ['耐心等待机会', '重视价值投资', '简单生活'],
            reason: '你欣赏长远眼光和稳健的决策风格'
        },
        '史蒂夫·乔布斯': {
            shared: ['完美主义', '创新思维', '简约美学'],
            behaviors: ['追求极致细节', '挑战现状', '重视用户体验'],
            reason: '你追求卓越和创新，欣赏简约之美'
        },
        '鲁迅': {
            shared: ['批判性思维', '社会责任感', '文字力量'],
            behaviors: ['犀利洞察', '关注社会问题', '以笔为剑'],
            reason: '你具有社会责任感，重视思想深度'
        },
        '梅兰芳': {
            shared: ['艺术追求', '精益求精', '文化传承'],
            behaviors: ['刻苦练习', '追求艺术完美', '传承文化精髓'],
            reason: '你重视艺术修养和文化传承'
        },
        '王小波': {
            shared: ['独立思考', '幽默智慧', '自由精神'],
            behaviors: ['质疑权威', '用幽默表达观点', '追求精神自由'],
            reason: '你欣赏独立思考和自由精神'
        }
    };
    
    return celebrities.map(celebrity => {
        const trait = traits[celebrity.name] || {
            shared: ['独特个性', '个人魅力', '鲜明特质'],
            behaviors: ['展现个人风格', '坚持自我', '追求理想'],
            reason: '你被独特的个人魅力所吸引'
        };
        
        return {
            ...celebrity,
            ...trait
        };
    });
}

// 生成可检验行为清单
function generateBehaviorList() {
    return [
        '用系统而非碎片的方式思考问题',
        '在压力下依然保持逻辑清晰',
        '有明确的长期目标并持续行动',
        '需要深度交流而非表面寒暄',
        '用行动而非空话表达关心',
        '尊重彼此的独处时间和空间',
        '有严格或至少规律的生活节奏',
        '对工作/爱好有深度投入',
        '在简单生活中创造美感'
    ];
}

// 生成宇宙级提醒文案
function generateCosmicReminder() {
    return "你不是在寻找某个名人的复制品，而是在寻找与你'星系参数'共振的特质组合。这5位名人展示了你可能被吸引的'引力模式'：马斯克的理性与行动力、奥普拉的情感深度、坂本龙一的静谧审美、梁思成的严谨系统、林徽因的平衡优雅。现实中的理想伴侣，可能是这些特质的某种混合。重要的是识别：哪些特质对你真正重要，哪些差异你可以接受。完美不存在，但共振真实存在。清晰自己会被什么吸引，是不将就的第一步。";
}

// 生成结果页
function generateResultPage(userScores, matchedCelebrities) {
    const analyzedCelebrities = generateTraitAnalysis(matchedCelebrities);
    const behaviorList = generateBehaviorList();
    const cosmicReminder = generateCosmicReminder();
    
    // 创建结果页HTML
    const resultHTML = `
        <div class="result-page">
            <div class="container">
                <h2 class="section-title">你的灵魂星球探测结果</h2>
                
                <!-- 得分展示 -->
                <div class="score-section">
                    <h3>你的5维度得分</h3>
                    <div class="score-grid">
                        <div class="score-item">
                            <span class="score-label">轨道参数</span>
                            <span class="score-value">${userScores[0]}</span>
                        </div>
                        <div class="score-item">
                            <span class="score-label">地质成分</span>
                            <span class="score-value">${userScores[1]}</span>
                        </div>
                        <div class="score-item">
                            <span class="score-label">磁场强度</span>
                            <span class="score-value">${userScores[2]}</span>
                        </div>
                        <div class="score-item">
                            <span class="score-label">星云光谱</span>
                            <span class="score-value">${userScores[3]}</span>
                        </div>
                        <div class="score-item">
                            <span class="score-label">综合原型</span>
                            <span class="score-value">${userScores[4]}</span>
                        </div>
                    </div>
                </div>
                
                <!-- 国外参照系 -->
                <div class="celebrity-section">
                    <h3>【国外参照系】你可能喜欢这类特质：</h3>
                    <div class="celebrity-grid">
                        ${analyzedCelebrities.filter(c => c.country === 'foreign').map((celebrity, index) => `
                            <div class="celebrity-card">
                                <h4>${index + 1}. ${celebrity.name}式（匹配度${celebrity.matchScore}%）</h4>
                                <p><strong>共享特质：</strong>${celebrity.shared.join('、')}</p>
                                <p><strong>可观察行为：</strong>${celebrity.behaviors.join('、')}</p>
                                <p><strong>适合你的原因：</strong>${celebrity.reason}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- 国内参照系 -->
                <div class="celebrity-section">
                    <h3>【国内参照系】这些特质你也会被吸引：</h3>
                    <div class="celebrity-grid">
                        ${analyzedCelebrities.filter(c => c.country === 'domestic').map((celebrity, index) => `
                            <div class="celebrity-card">
                                <h4>${index + 4}. ${celebrity.name}式（匹配度${celebrity.matchScore}%）</h4>
                                <p><strong>共享特质：</strong>${celebrity.shared.join('、')}</p>
                                <p><strong>可观察行为：</strong>${celebrity.behaviors.join('、')}</p>
                                <p><strong>适合你的原因：</strong>${celebrity.reason}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- 可检验行为清单 -->
                <div class="behavior-section">
                    <h3>可检验行为清单：</h3>
                    <ul class="behavior-list">
                        ${behaviorList.map(behavior => `<li>${behavior}</li>`).join('')}
                    </ul>
                </div>
                
                <!-- 宇宙级提醒 -->
                <div class="cosmic-reminder">
                    <h3>宇宙级提醒：</h3>
                    <p>${cosmicReminder}</p>
                </div>
                
                <!-- 操作按钮 -->
                <div class="result-buttons">
                    <button class="cta-button" onclick="window.location.href='#home'">重新测试</button>
                    <button class="cta-button" onclick="printResult()">打印结果</button>
                </div>
            </div>
        </div>
    `;
    
    // 创建结果页容器
    const resultContainer = document.createElement('div');
    resultContainer.id = 'result';
    resultContainer.innerHTML = resultHTML;
    
    // 添加到页面
    document.body.appendChild(resultContainer);
    
    // 滚动到结果页
    window.scrollTo({
        top: resultContainer.offsetTop - 80,
        behavior: 'smooth'
    });
}

// 测试提交功能
function submitTest() {
    // 收集所有问题的答案
    const answers = {};
    
    // 收集单选题答案
    const radioQuestions = ['q1', 'q6', 'q7', 'q8', 'q11', 'q13', 'q15', 'q19', 'q20', 'q21', 'q24', 'q25', 'q28', 'q29', 'q30', 'q35', 'q38', 'q39', 'q40', 'q41', 'q42', 'q43', 'q44', 'q45'];
    radioQuestions.forEach(question => {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        answers[question] = selected ? selected.value : null;
    });
    
    // 收集多选题答案
    const checkboxQuestions = ['q3', 'q9', 'q14', 'q16', 'q22', 'q27', 'q34', 'q36'];
    checkboxQuestions.forEach(question => {
        const selected = Array.from(document.querySelectorAll(`input[name="${question}"]:checked`)).map(cb => cb.value);
        answers[question] = selected;
    });
    
    // 收集滑动条答案
    const sliderQuestions = ['q2', 'q37'];
    sliderQuestions.forEach(question => {
        const sliders = document.querySelectorAll(`.slider-group input[type="range"]`);
        const values = {};
        sliders.forEach((slider, index) => {
            const label = slider.previousElementSibling.textContent;
            values[label] = slider.value;
        });
        answers[question] = values;
    });
    
    // 收集评分题答案
    const ratingQuestions = ['q5', 'q12', 'q17', 'q26', 'q31'];
    const ratingSliders = document.querySelectorAll('.rating-slider');
    ratingQuestions.forEach((question, index) => {
        if (ratingSliders[index]) {
            answers[question] = ratingSliders[index].value;
        }
    });
    
    // 收集排序题答案
    const sortableQuestions = ['q4', 'q10', 'q18', 'q23', 'q32', 'q33'];
    const sortableLists = document.querySelectorAll('.sortable-list');
    sortableQuestions.forEach((question, index) => {
        if (sortableLists[index]) {
            const items = Array.from(sortableLists[index].children);
            answers[question] = items.map(item => item.textContent.trim());
        }
    });
    
    // 验证是否所有问题都已回答
    let allAnswered = true;
    let unanswered = [];
    
    // 检查单选题
    radioQuestions.forEach(question => {
        if (!answers[question]) {
            allAnswered = false;
            unanswered.push(question);
        }
    });
    
    if (!allAnswered) {
        alert(`请回答所有问题：${unanswered.join(', ')}`);
        return;
    }
    
    // 计算用户得分
    const userScores = calculateUserScores(answers);
    
    // 匹配名人
    const matchedCelebrities = matchCelebrities(userScores);
    
    // 生成结果页
    generateResultPage(userScores, matchedCelebrities);
    
    // 显示提交成功消息
    console.log('测试答案:', answers);
    console.log('用户得分:', userScores);
    console.log('匹配名人:', matchedCelebrities);
}

// 打印结果
function printResult() {
    window.print();
}

// 滚动动画
function scrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.section-title, .test-part, .about-content, .result-page');
    animatedElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 鼠标移动效果
function mouseMoveEffects() {
    document.addEventListener('mousemove', (e) => {
        const nebula = document.querySelector('.nebula');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        if (nebula) {
            nebula.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px)`;
        }
    });
}

// 按钮悬停效果增强
function enhanceButtonEffects() {
    const buttons = document.querySelectorAll('.cta-button, .submit-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 30px rgba(106, 13, 173, 0.6)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 20px rgba(106, 13, 173, 0.3)';
        });
    });
}

// 导航栏滚动效果
function navbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// 初始化所有功能
function init() {
    createStars();
    smoothScroll();
    scrollAnimations();
    mouseMoveEffects();
    enhanceButtonEffects();
    navbarScrollEffect();
    initSliders();
    initMultiSelect();
    initSortableLists();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);