<template>
  <FrontLayout>
    <div class="home-container">
      <!-- 搜索区域 -->
      <div class="search-section">
        <div class="search-box">
          <el-input
            v-model="searchForm.keyword"
            placeholder="搜索老师姓名、科目或地区..."
            class="search-input"
            size="large"
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" size="large" @click="handleSearch" class="search-btn">
            搜索
          </el-button>
        </div>

        <!-- 筛选条件 -->
        <div class="filter-section">
          <div class="filter-item">
            <span class="filter-label">科目：</span>
            <el-tag
              v-for="subject in subjects"
              :key="subject.value"
              :type="searchForm.subject === subject.value ? 'primary' : 'info'"
              :effect="searchForm.subject === subject.value ? 'dark' : 'plain'"
              @click="handleSubjectFilter(subject.value)"
              class="filter-tag"
            >
              {{ subject.label }}
            </el-tag>
          </div>

          <div class="filter-item">
            <span class="filter-label">价格区间：</span>
            <el-tag
              v-for="price in priceRanges"
              :key="price.value"
              :type="searchForm.priceRange === price.value ? 'primary' : 'info'"
              :effect="searchForm.priceRange === price.value ? 'dark' : 'plain'"
              @click="handlePriceFilter(price.value)"
              class="filter-tag"
            >
              {{ price.label }}
            </el-tag>
          </div>

          <div class="filter-item">
            <span class="filter-label">排序：</span>
            <el-select v-model="searchForm.sort" @change="handleSortChange" style="width: 120px;">
              <el-option label="综合排序" value="default" />
              <el-option label="价格从低到高" value="priceAsc" />
              <el-option label="价格从高到低" value="priceDesc" />
              <el-option label="评分最高" value="rating" />
            </el-select>
          </div>
        </div>
      </div>

      <!-- 统计信息 -->
      <div class="stats-section">
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-number">{{ stats.totalTeachers }}</div>
              <div class="stat-label">注册老师</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-number">{{ stats.totalStudents }}</div>
              <div class="stat-label">注册学生</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-number">{{ stats.successMatches }}</div>
              <div class="stat-label">成功匹配</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-number">{{ stats.satisfaction }}%</div>
              <div class="stat-label">满意度</div>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- 老师列表 -->
      <div class="teachers-section">
        <div class="section-header">
          <h2>推荐老师</h2>
          <span class="teacher-count">共找到 {{ filteredTeachers.length }} 位老师</span>
        </div>

        <div v-loading="loading" class="teachers-grid">
          <div
            v-for="teacher in paginatedTeachers"
            :key="teacher.id"
            class="teacher-card"
            @click="goToTeacherDetail(teacher.id)"
          >
            <div class="teacher-header">
              <el-avatar :src="teacher.avatar || defaultAvatar" :size="80" class="teacher-avatar" />
              <div class="teacher-basic">
                <h3 class="teacher-name">{{ teacher.name }}</h3>
                <div class="teacher-rating">
                  <el-rate :value="teacher.rating" disabled size="small" />
                  <span class="rating-text">{{ teacher.rating }}分</span>
                </div>
              </div>
            </div>

            <div class="teacher-info">
              <div class="info-item">
                <el-icon><School /></el-icon>
                <span>{{ teacher.subject }}</span>
              </div>
              <div class="info-item">
                <el-icon><Location /></el-icon>
                <span>{{ teacher.area }}</span>
              </div>
              <div class="info-item">
                <el-icon><Clock /></el-icon>
                <span>{{ teacher.experience }}年经验</span>
              </div>
            </div>

            <div class="teacher-price">
              <span class="price">¥{{ teacher.price }}/小时</span>
              <el-tag :type="teacher.status === 'active' ? 'success' : 'warning'" size="small">
                {{ teacher.status === 'active' ? '可预约' : '忙碌中' }}
              </el-tag>
            </div>

            <div class="teacher-intro">
              {{ teacher.introduction || '暂无简介' }}
            </div>

            <div class="teacher-tags">
              <el-tag
                v-for="tag in teacher.tags || []"
                :key="tag"
                size="small"
                type="info"
                effect="plain"
              >
                {{ tag }}
              </el-tag>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <el-empty
          v-if="!loading && filteredTeachers.length === 0"
          description="暂无符合条件的老师"
          style="margin-top: 50px;"
        >
          <el-button type="primary" @click="resetFilters">重置筛选条件</el-button>
        </el-empty>

        <!-- 分页 -->
        <el-pagination
          v-if="filteredTeachers.length > 0"
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[12, 24, 48]"
          :total="filteredTeachers.length"
          layout="total, sizes, prev, pager, next, jumper"
          class="pagination"
          @change="handlePageChange"
        />
      </div>
    </div>
  </FrontLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search, School, Location, Clock } from '@element-plus/icons-vue'
import FrontLayout from '../../../components/layout/FrontLayout.vue'
import { getTeacherList } from '../../../api/frontApi'

const router = useRouter()
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(12)
const defaultAvatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

// 搜索表单
const searchForm = ref({
  keyword: '',
  subject: '',
  priceRange: '',
  sort: 'default'
})

// 科目选项
const subjects = [
  { value: '', label: '全部科目' },
  { value: '小学', label: '小学' },
  { value: '初中', label: '初中' },
  { value: '高中', label: '高中' },
  { value: '音乐', label: '音乐' },
  { value: '艺术', label: '艺术' },
  { value: '书法', label: '书法' },
  { value: '奥数', label: '奥数' },
  { value: '编程', label: '编程' }
]

// 价格区间
const priceRanges = [
  { value: '', label: '全部价格' },
  { value: '0-50', label: '50元以下' },
  { value: '50-100', label: '50-100元' },
  { value: '100-200', label: '100-200元' },
  { value: '200+', label: '200元以上' }
]

// 统计数据
const stats = ref({
  totalTeachers: 156,
  totalStudents: 1280,
  successMatches: 892,
  satisfaction: 98
})

// 老师数据
const teachers = ref<any[]>([])

// 模拟老师数据（实际从API获取）
const mockTeachers = [
  {
    id: 1,
    name: '张老师',
    avatar: '',
    subject: '高中数学',
    area: '北京市海淀区',
    experience: 8,
    price: 150,
    rating: 4.9,
    status: 'active',
    introduction: '重点中学数学教师，8年教学经验，擅长高考数学辅导，所带学生多名考入985高校。',
    tags: ['高考辅导', '一对一', '提分快']
  },
  {
    id: 2,
    name: '李老师',
    avatar: '',
    subject: '初中英语',
    area: '上海市浦东新区',
    experience: 6,
    price: 120,
    rating: 4.8,
    status: 'active',
    introduction: '专业英语教师，口语标准，教学方法灵活多样，深受学生喜爱。',
    tags: ['口语训练', '语法精讲', '趣味教学']
  },
  {
    id: 3,
    name: '王老师',
    avatar: '',
    subject: '小学全科',
    area: '广州市天河区',
    experience: 10,
    price: 100,
    rating: 4.9,
    status: 'active',
    introduction: '小学高级教师，10年教龄，有耐心，擅长培养小学生的学习兴趣。',
    tags: ['小学辅导', '培养兴趣', '耐心细致']
  },
  {
    id: 4,
    name: '陈老师',
    avatar: '',
    subject: '高中物理',
    area: '深圳市南山区',
    experience: 7,
    price: 180,
    rating: 4.7,
    status: 'active',
    introduction: '物理竞赛指导老师，多年高考物理辅导经验，善于启发式教学。',
    tags: ['物理竞赛', '高考冲刺', '思维训练']
  },
  {
    id: 5,
    name: '刘老师',
    avatar: '',
    subject: '音乐',
    area: '杭州市西湖区',
    experience: 12,
    price: 200,
    rating: 4.8,
    status: 'active',
    introduction: '音乐学院毕业，钢琴、声乐教学经验丰富，注重音乐素养培养。',
    tags: ['钢琴', '声乐', '音乐理论']
  },
  {
    id: 6,
    name: '赵老师',
    avatar: '',
    subject: '编程',
    area: '北京市朝阳区',
    experience: 5,
    price: 200,
    rating: 4.6,
    status: 'active',
    introduction: '前大厂工程师，少儿编程教育专家，Python、C++等语言教学。',
    tags: ['Python', 'C++', '算法竞赛']
  }
]

// 筛选后的老师数据
const filteredTeachers = computed(() => {
  let result = [...teachers.value]

  // 关键词搜索
  if (searchForm.value.keyword) {
    const keyword = searchForm.value.keyword.toLowerCase()
    result = result.filter(teacher => 
      teacher.name.toLowerCase().includes(keyword) ||
      teacher.subject.toLowerCase().includes(keyword) ||
      teacher.area.toLowerCase().includes(keyword) ||
      teacher.introduction.toLowerCase().includes(keyword)
    )
  }

  // 科目筛选
  if (searchForm.value.subject) {
    result = result.filter(teacher => teacher.subject.includes(searchForm.value.subject))
  }

  // 价格筛选
  if (searchForm.value.priceRange) {
    result = result.filter(teacher => {
      const price = teacher.price
      switch (searchForm.value.priceRange) {
        case '0-50':
          return price < 50
        case '50-100':
          return price >= 50 && price < 100
        case '100-200':
          return price >= 100 && price < 200
        case '200+':
          return price >= 200
        default:
          return true
      }
    })
  }

  // 排序
  switch (searchForm.value.sort) {
    case 'priceAsc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'priceDesc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    default:
      // 综合排序（评分优先，其次价格）
      result.sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating
        return a.price - b.price
      })
  }

  return result
})

// 分页后的老师数据
const paginatedTeachers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredTeachers.value.slice(start, end)
})

// 加载老师数据
const loadTeachers = async () => {
  loading.value = true
  try {
    // 实际项目中这里调用API
    // const response = await getTeacherList()
    // teachers.value = response.data || []
    
    // 模拟数据
    teachers.value = mockTeachers
  } catch (error) {
    ElMessage.error('加载老师数据失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
}

// 科目筛选
const handleSubjectFilter = (subject: string) => {
  searchForm.value.subject = searchForm.value.subject === subject ? '' : subject
  currentPage.value = 1
}

// 价格筛选
const handlePriceFilter = (priceRange: string) => {
  searchForm.value.priceRange = searchForm.value.priceRange === priceRange ? '' : priceRange
  currentPage.value = 1
}

// 排序变化
const handleSortChange = () => {
  currentPage.value = 1
}

// 重置筛选
const resetFilters = () => {
  searchForm.value = {
    keyword: '',
    subject: '',
    priceRange: '',
    sort: 'default'
  }
  currentPage.value = 1
}

// 分页变化
const handlePageChange = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 跳转到老师详情页
const goToTeacherDetail = (id: number) => {
  router.push(`/teacher/${id}`)
}

onMounted(() => {
  loadTeachers()
})
</script>

<style scoped>
.home-container {
  padding: 20px 0;
}

.search-section {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.search-box {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.search-input {
  flex: 1;
}

.search-btn {
  min-width: 100px;
}

.filter-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-label {
  font-weight: 600;
  color: #333;
  min-width: 60px;
}

.filter-tag {
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-tag:hover {
  transform: translateY(-1px);
}

.stats-section {
  margin-bottom: 30px;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 25px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-card:nth-child(2) {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-card:nth-child(3) {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-card:nth-child(4) {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}

.teachers-section {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.section-header h2 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.teacher-count {
  color: #999;
  font-size: 14px;
}

.teachers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
  margin-bottom: 30px;
}

.teacher-card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fff;
}

.teacher-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.teacher-header {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}

.teacher-basic {
  flex: 1;
}

.teacher-name {
  margin: 0 0 8px 0;
  color: #333;
  font-size: 18px;
}

.teacher-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-text {
  color: #999;
  font-size: 12px;
}

.teacher-info {
  margin-bottom: 15px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: #666;
  font-size: 14px;
}

.teacher-price {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.price {
  font-size: 20px;
  color: #e6a23c;
  font-weight: bold;
}

.teacher-intro {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.teacher-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@media (max-width: 768px) {
  .search-box {
    flex-direction: column;
  }
  
  .filter-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .teachers-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
