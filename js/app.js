// 全局应用数据
const AppData = {
    // 当前登录状态（从localStorage恢复）
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    userRole: localStorage.getItem('userRole') || '',
    currentDriver: localStorage.getItem('currentDriver') || '',
    
    // 管理员密码
    adminPassword: localStorage.getItem('adminPassword') || 'admin123',
    
    // 司机账号
    driverAccounts: JSON.parse(localStorage.getItem('driverAccounts') || '{}'),
    
    // 配送数据
    deliveryData: JSON.parse(localStorage.getItem('deliveryData') || '[]'),
    
    // 筛选选项
    filters: {
        drivers: JSON.parse(localStorage.getItem('drivers') || '[]'),
        hotels: [],
        times: []
    },
    
    // 真实初始数据（从Excel导入）
    initialData: {
        drivers: ["于瀛", "侯春艳", "候晓军", "刁鹏飞", "刘兵", "徐家保", "徐家宝", "徐挺", "汤磊", "王冬兰", "王晨", "邱实"],
        hotels: [
            { id: 1, hotel: '千琇悦酒店', time: '08:30:00', driver: '徐家保', contact: '', phone: '', remark: '' },
            { id: 2, hotel: '尼依格罗酒店', time: '08:00:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 3, hotel: '丽思卡尔顿', time: '09:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 4, hotel: '古运河英迪格酒店', time: '09:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 5, hotel: '华美达(3月结束)', time: '6:30之前', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 6, hotel: '汇融假日酒店', time: '08:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 7, hotel: '新区万豪酒店', time: '09:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 8, hotel: '狮山会议中心', time: '08:30:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 9, hotel: '苏州丽思卡尔顿', time: '09:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 10, hotel: '古运河洲际逸衡酒店', time: '09:00:00', driver: '刁鹏飞', contact: '', phone: '', remark: '' },
            { id: 11, hotel: '金普顿竹辉酒店', time: '08:30:00', driver: '侯春艳', contact: '', phone: '', remark: '' },
            { id: 12, hotel: '苏州云启一方酒店', time: '09:00:00', driver: '侯春艳', contact: '', phone: '', remark: '' },
            { id: 13, hotel: '相城区铂尔曼酒店', time: '09:00:00', driver: '侯春艳', contact: '', phone: '', remark: '' },
            { id: 14, hotel: '中茵皇冠酒店', time: '08:00:00', driver: '侯春艳', contact: '', phone: '', remark: '' },
            { id: 15, hotel: '常熟昆承湖凯悦酒店', time: '08:30:00', driver: '候晓军', contact: '', phone: '', remark: '' },
            { id: 16, hotel: '龙腾希尔顿酒店', time: '08:30:00', driver: '候晓军', contact: '', phone: '', remark: '' },
            { id: 17, hotel: '常熟日航酒店', time: '07:40:00', driver: '候晓军', contact: '', phone: '', remark: '' },
            { id: 18, hotel: '待分配-加点', time: '', driver: '候晓军', contact: '', phone: '', remark: '' },
            { id: 19, hotel: '水中天酒店', time: '09:00:00', driver: '刘兵', contact: '', phone: '', remark: '' },
            { id: 20, hotel: '阳澄湖澜廷酒店', time: '09:00:00', driver: '刘兵', contact: '', phone: '', remark: '' },
            { id: 21, hotel: '阳澄湖英迪格', time: '08:30:00', driver: '刘兵', contact: '', phone: '', remark: '' },
            { id: 22, hotel: '昆山华邑酒店', time: '09:30:00', driver: '刘兵', contact: '', phone: '', remark: '' },
            { id: 23, hotel: '苏州广电希尔顿酒店', time: '08:00:00', driver: '邱实', contact: '', phone: '', remark: '' },
            { id: 24, hotel: '苏州四季酒店', time: '09:00:00', driver: '邱实', contact: '', phone: '', remark: '' },
            { id: 25, hotel: '福朋酒店', time: '8:30以后', driver: '邱实', contact: '', phone: '', remark: '' },
            { id: 26, hotel: 'w酒店', time: '08:30:00', driver: '邱实', contact: '', phone: '', remark: '' },
            { id: 27, hotel: '虎丘璞燊酒店', time: '弹性', driver: '汤磊', contact: '', phone: '', remark: '' },
            { id: 28, hotel: '苏州环秀湖诺富特酒店', time: '7:00-10:00', driver: '汤磊', contact: '', phone: '', remark: '' },
            { id: 29, hotel: '苏州市国际会议酒店有限公司', time: '09:00:00', driver: '汤磊', contact: '', phone: '', remark: '' },
            { id: 30, hotel: '友新提货', time: '', driver: '汤磊', contact: '', phone: '', remark: '' },
            { id: 31, hotel: '苏州狮山悦榕庄及悦椿酒店', time: '08:30:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 32, hotel: '苏高新棠麓酒店', time: '07:30:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 33, hotel: '苏州新区纽威酒店', time: '07:00:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 34, hotel: '苏州清山酒店', time: '06:30:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 35, hotel: '新区日航酒店', time: '06:00:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 36, hotel: '苏州工业园区AC 欧轩 酒店', time: '06:00:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 37, hotel: '裸心泊酒店', time: '08:30:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 38, hotel: '树山裸心隐', time: '08:30:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 39, hotel: '源宿酒店', time: '08:00:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 40, hotel: '高新区希尔顿', time: '08:00:00', driver: '王晨', contact: '', phone: '', remark: '' },
            { id: 41, hotel: '金鸡湖大酒店', time: '08:00:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 42, hotel: '苏州观园酒店', time: '08:00:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 43, hotel: '凯宾斯基酒店', time: '05:30:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 44, hotel: '金鸡湖高尔夫酒店', time: '07:00:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 45, hotel: '高铁金科大酒店', time: '08:00:00', driver: '王冬兰', contact: '', phone: '', remark: '' },
            { id: 46, hotel: '尹山湖希尔顿', time: '9:00之后', driver: '徐家宝', contact: '', phone: '', remark: '' },
            { id: 47, hotel: '苏州工业园区香格里拉酒店', time: '08:30:00', driver: '徐家保', contact: '', phone: '', remark: '' },
            { id: 48, hotel: '凯悦酒店', time: '08:30:00', driver: '徐家保', contact: '', phone: '', remark: '' },
            { id: 49, hotel: '金鸡湖英迪格酒店', time: '08:30:00', driver: '徐家保', contact: '', phone: '', remark: '' },
            { id: 50, hotel: '独墅湖世尊酒店', time: '05:30:00', driver: '徐家保', contact: '', phone: '', remark: '' },
            { id: 51, hotel: '尼盛万丽酒店', time: '06:00:00', driver: '徐挺', contact: '', phone: '', remark: '' },
            { id: 52, hotel: '苏工业园区诺富特酒店', time: '09:00:00', driver: '徐挺', contact: '', phone: '', remark: '' },
            { id: 53, hotel: '洲际酒店', time: '6:00前早餐送员工西厨，8:00以后送其他四个厨房', driver: '徐挺', contact: '', phone: '', remark: '' },
            { id: 54, hotel: '柏悦酒店', time: '08:00:00', driver: '徐挺', contact: '', phone: '', remark: '' },
            { id: 55, hotel: '管委会', time: '06:30:00', driver: '刘兵', contact: '', phone: '', remark: '' },
            { id: 56, hotel: '吴中希尔顿酒店', time: '09:00:00', driver: '于瀛', contact: '', phone: '', remark: '' },
            { id: 57, hotel: '吴江逸林希尔顿酒店', time: '09:00:00', driver: '于瀛', contact: '', phone: '', remark: '' },
            { id: 58, hotel: '太湖假日酒店', time: '7:00-9:00', driver: '于瀛', contact: '', phone: '', remark: '' },
            { id: 59, hotel: '香谷里酒店', time: '6:30之前', driver: '于瀛', contact: '', phone: '', remark: '' },
            { id: 60, hotel: '太美逸郡', time: '弹性', driver: '于瀛', contact: '', phone: '', remark: '' }
        ]
    },
    
    // 初始化数据
    init() {
        // 强制重置数据（首次加载或数据为空时）
        const hasData = localStorage.getItem('deliveryData');
        if (!hasData || this.deliveryData.length === 0) {
            this.deliveryData = [...this.initialData.hotels];
            this.filters.drivers = [...this.initialData.drivers];
            this.saveData();
            this.saveDrivers();
            console.log('数据已初始化:', this.deliveryData.length, '家酒店');
        }
        
        // 如果司机列表为空，使用初始司机
        if (this.filters.drivers.length === 0) {
            this.filters.drivers = [...this.initialData.drivers];
            this.saveDrivers();
        }
        
        // 初始化司机账号
        this.filters.drivers.forEach(driver => {
            if (!this.driverAccounts[driver]) {
                this.driverAccounts[driver] = {
                    password: this.getPinyin(driver),
                    isFirstLogin: true
                };
            }
        });
        this.saveAccounts();
        
        this.updateFilters();
    },
    
    // 保存数据到本地存储
    saveData() {
        localStorage.setItem('deliveryData', JSON.stringify(this.deliveryData));
        this.updateFilters();
    },
    
    saveDrivers() {
        localStorage.setItem('drivers', JSON.stringify(this.filters.drivers));
    },
    
    saveAccounts() {
        localStorage.setItem('driverAccounts', JSON.stringify(this.driverAccounts));
    },
    
    savePassword(password) {
        this.adminPassword = password;
        localStorage.setItem('adminPassword', password);
    },
    
    // 更新筛选选项
    updateFilters() {
        const hotels = [...new Set(this.deliveryData.map(item => item.hotel))];
        const times = [...new Set(this.deliveryData.map(item => item.time).filter(Boolean))];
        this.filters.hotels = hotels;
        this.filters.times = times;
    },
    
    // 获取拼音首字母（简化版）
    getPinyin(name) {
        const pinyinMap = {
            '于瀛': 'yy', '侯春艳': 'hcy', '候晓军': 'hxj', '刁鹏飞': 'dpf',
            '刘兵': 'lb', '徐家保': 'xjb', '徐家宝': 'xjb2', '徐挺': 'xt',
            '汤磊': 'tl', '王冬兰': 'wdl', '王晨': 'wc', '邱实': 'qs'
        };
        return pinyinMap[name] || name.toLowerCase().replace(/[^a-z]/g, '');
    },
    
    // 获取司机的订单
    getDriverOrders(driverName) {
        return this.deliveryData.filter(item => item.driver === driverName);
    },
    
    // 验证司机登录
    verifyDriver(driverName, password) {
        const account = this.driverAccounts[driverName];
        if (!account) return false;
        
        const validPassword = account.isFirstLogin ? this.getPinyin(driverName) : account.password;
        if (password === validPassword) {
            this.isLoggedIn = true;
            this.userRole = 'driver';
            this.currentDriver = driverName;
            // 保存登录状态
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'driver');
            localStorage.setItem('currentDriver', driverName);
            return true;
        }
        return false;
    },
    
    // 验证管理员登录
    verifyAdmin(password) {
        if (password === this.adminPassword) {
            this.isLoggedIn = true;
            this.userRole = 'admin';
            // 保存登录状态
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'admin');
            localStorage.removeItem('currentDriver');
            return true;
        }
        return false;
    },
    
    // 登出
    logout() {
        this.isLoggedIn = false;
        this.userRole = '';
        this.currentDriver = '';
        // 清除登录状态
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userRole');
        localStorage.removeItem('currentDriver');
    },
    
    // 修改司机密码
    changeDriverPassword(driverName, newPassword) {
        if (this.driverAccounts[driverName]) {
            this.driverAccounts[driverName].password = newPassword;
            this.driverAccounts[driverName].isFirstLogin = false;
            this.saveAccounts();
            return true;
        }
        return false;
    },
    
    // 重置司机密码
    resetDriverPassword(driverName) {
        const defaultPwd = this.getPinyin(driverName);
        if (this.driverAccounts[driverName]) {
            this.driverAccounts[driverName].password = defaultPwd;
            this.driverAccounts[driverName].isFirstLogin = true;
            this.saveAccounts();
        }
        return defaultPwd;
    }
};

// 初始化
AppData.init();

// 页面跳转工具
function navigateTo(url) {
    window.location.href = url;
}

function goBack() {
    window.history.back();
}

// 检查登录状态
function checkLogin(role) {
    if (!AppData.isLoggedIn || (role && AppData.userRole !== role)) {
        navigateTo('index.html');
        return false;
    }
    return true;
}

// 显示提示
function showToast(message, type = 'info') {
    // 创建提示元素
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: ${type === 'error' ? '#ef4444' : '#2d5a45'};
        color: #fff;
        padding: 16px 32px;
        border-radius: 12px;
        font-size: 16px;
        z-index: 9999;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        max-width: 80%;
        text-align: center;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// 显示确认对话框
function showConfirm(title, content, onConfirm) {
    if (confirm(content)) {
        onConfirm();
    }
}
