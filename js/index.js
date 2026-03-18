// 主页逻辑
let allHotels = [];
let filteredHotels = [];

// 颜色配置
const driverColors = [
    { bg: '#e8f5e9', border: '#4caf50', avatar: '#2e7d32' },
    { bg: '#e3f2fd', border: '#2196f3', avatar: '#1565c0' },
    { bg: '#fff3e0', border: '#ff9800', avatar: '#ef6c00' },
    { bg: '#fce4ec', border: '#e91e63', avatar: '#c2185b' },
    { bg: '#f3e5f5', border: '#9c27b0', avatar: '#7b1fa2' },
    { bg: '#e0f2f1', border: '#009688', avatar: '#00695c' },
    { bg: '#fff8e1', border: '#ffc107', avatar: '#ffa000' },
    { bg: '#e8eaf6', border: '#3f51b5', avatar: '#283593' },
    { bg: '#fce8e6', border: '#f44336', avatar: '#c62828' },
    { bg: '#e0f7fa', border: '#00bcd4', avatar: '#00838f' },
    { bg: '#f1f8e9', border: '#8bc34a', avatar: '#558b2f' },
    { bg: '#efebe9', border: '#795548', avatar: '#4e342e' }
];

// 页面加载
document.addEventListener('DOMContentLoaded', function() {
    loadDrivers();
    loadHotels();
});

// 加载司机列表
function loadDrivers() {
    const driverListEl = document.getElementById('driverList');
    const drivers = AppData.filters.drivers || [];
    
    if (drivers.length === 0) {
        driverListEl.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">👷</div>
                <div class="empty-text">暂无司机数据</div>
            </div>
        `;
        return;
    }
    
    driverListEl.innerHTML = drivers.map((name, index) => {
        const color = driverColors[index % driverColors.length];
        return `
            <div class="driver-item" onclick="selectDriver('${name}')" 
                 style="background: ${color.bg}; border-left: 4px solid ${color.border};"
                 role="button"
                 aria-label="选择司机 ${name}">
                <div class="driver-avatar" style="background: ${color.avatar};"
                     aria-hidden="true">${name[0]}</div>
                <div class="driver-name">${name}</div>
                <span class="arrow" aria-hidden="true">></span>
            </div>
        `;
    }).join('');
}

// 选择司机
function selectDriver(driverName) {
    navigateTo(`login.html?driver=${encodeURIComponent(driverName)}`);
}

// 跳转到管理员登录
function goToAdmin() {
    navigateTo('login.html?type=admin');
}

// 加载酒店数据
function loadHotels() {
    allHotels = AppData.deliveryData || [];
    filteredHotels = [...allHotels];
    
    // 更新司机筛选下拉框
    const driverFilter = document.getElementById('driverFilter');
    const drivers = AppData.filters.drivers || [];
    driverFilter.innerHTML = '<option value="">全部司机</option>' + 
        drivers.map(d => `<option value="${d}">${d}</option>`).join('');
}

// 显示酒店弹窗
function showHotelModal() {
    document.getElementById('hotelModal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; // 防止背景滚动
    filterHotels();
}

// 隐藏酒店弹窗
function hideHotelModal() {
    document.getElementById('hotelModal').style.display = 'none';
    document.body.style.overflow = ''; // 恢复背景滚动
}

// 筛选酒店
function filterHotels() {
    const keyword = document.getElementById('hotelSearchInput').value.trim().toLowerCase();
    const driverFilter = document.getElementById('driverFilter').value;
    
    // 显示/隐藏清除按钮
    document.getElementById('clearSearch').style.display = keyword ? 'block' : 'none';
    
    filteredHotels = allHotels.filter(item => {
        // 司机筛选
        if (driverFilter && item.driver !== driverFilter) {
            return false;
        }
        
        // 关键词筛选
        if (keyword) {
            const hotelMatch = item.hotel && item.hotel.toLowerCase().includes(keyword);
            const contactMatch = item.contact && item.contact.toLowerCase().includes(keyword);
            const phoneMatch = item.phone && item.phone.includes(keyword);
            const remarkMatch = item.remark && item.remark.toLowerCase().includes(keyword);
            return hotelMatch || contactMatch || phoneMatch || remarkMatch;
        }
        
        return true;
    });
    
    renderHotelList();
}

// 渲染酒店列表
function renderHotelList() {
    const container = document.getElementById('hotelListContainer');
    document.getElementById('hotelCount').textContent = `共 ${filteredHotels.length} 家`;
    
    if (filteredHotels.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🏨</div>
                <div class="empty-text">暂无酒店</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredHotels.map(item => `
        <div class="hotel-card">
            <div class="hotel-header">
                <span class="hotel-name">${item.hotel}</span>
                <span class="driver-tag ${!item.driver || item.driver === '？' ? 'unassigned' : ''}">
                    ${item.driver && item.driver !== '？' ? item.driver : '未分配'}
                </span>
            </div>
            <div class="hotel-info">
                ${item.time ? `<span class="info-item">⏰ ${item.time}</span>` : ''}
                ${item.contact ? `<span class="info-item">👤 ${item.contact}</span>` : ''}
                ${item.phone ? `<span class="info-item">📞 ${item.phone}</span>` : ''}
                ${item.remark ? `<span class="info-item remark">📝 ${item.remark}</span>` : ''}
            </div>
        </div>
    `).join('');
}

// 清除搜索
function clearHotelSearch() {
    document.getElementById('hotelSearchInput').value = '';
    filterHotels();
}

// 点击弹窗外部关闭
document.addEventListener('click', function(e) {
    const modal = document.getElementById('hotelModal');
    if (modal && modal.style.display === 'flex') {
        if (e.target === modal) {
            hideHotelModal();
        }
    }
});

// ESC键关闭弹窗
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hideHotelModal();
    }
});
