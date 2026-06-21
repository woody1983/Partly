# Partly — 家具配件拆包管理系统

一个面向家具仓库操作员和售后主管的响应式前端原型，用于管理产品原型、拆包库存、配件状态与库位。

## 本地运行

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 已实现

- 工作台和运营指标
- 按配件、SKU、库位搜索
- 拆包库存列表与状态筛选
- 拆包实体配件全景
- 单个配件寄出和库位修改
- 录入新拆包库存
- 产品原型创建与编辑
- 移动端布局
- 浏览器 LocalStorage 数据持久化

界面依据 `awesome-design-md/design-md/airbnb/DESIGN.md` 的设计语言实现。
