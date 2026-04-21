export default {
	baseUrl: 'http://localhost:8080/springboot37ti7c59/',
	name: '/springboot37ti7c59',
	indexNav: [
// frontMenu com.jlwl.entity.Menu@274d9190
		{
			name: '课程信息',
			url: '/index/kechengxinxi',
		},
// frontMenu com.jlwl.entity.Menu@37f2ecd3
		{
			name: '作业信息',
			url: '/index/zuoyexinxi',
		},
		{
			name: '学习社区',
			url: '/index/forum'
		}, 
		{
			name: '在线测验',
			url: '/index/examPaper'
		}, 
		{
			name: '公告信息',
			url: '/index/news'
		},
	],
	cateList: [
		{
			name: '课程信息',
			refTable: 'kechengleixing',
			refColumn: 'kechengleixing',
		},
		{
			name: '学习社区',
			refTable: 'forumtype',
			refColumn: 'typename',
		},
		{
			name: '公告信息',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
