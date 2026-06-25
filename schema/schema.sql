-- B2B Website Database Schema for Cloudflare D1

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  detailed_description TEXT,
  specifications TEXT,
  image_url TEXT,
  gallery_images TEXT, -- JSON array of image URLs
  category TEXT,
  is_featured BOOLEAN DEFAULT 0,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Inquiries Table
CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  country TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, processing, completed
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Admins Table
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  email TEXT,
  role TEXT DEFAULT 'admin', -- super_admin, admin
  last_login DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_product ON inquiries(product_id);


INSERT OR IGNORE INTO admins (username, password_hash, email, role)
VALUES
('admin123', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'admin@example.com', 'admin'),
('staff', '10176e7b7b24d317acfcf8d2064cfd2f24e154f7b5a96603077d5ef813d6a6b6', 'staff@example.com', 'admin');

-- Insert sample products
INSERT OR IGNORE INTO products (id, name, description, detailed_description, specifications, image_url, category, is_featured)
VALUES
(1, 'Vue3 电商系统源码', '基于 Vue3 + Element Plus 的完整电商系统，包含商品管理、购物车、订单管理等功能模块。', '这是一套完整的 Vue3 电商系统源码，采用 Composition API 编写，代码结构清晰，注释完善。\n\n主要功能：\n• 用户注册登录（JWT 认证）\n• 商品分类浏览与搜索\n• 购物车管理\n• 订单创建与支付\n• 个人中心管理\n• 后台管理系统\n\n技术栈：Vue 3.4+, Pinia, Vue Router 4, Element Plus, Axios, Vite', '框架：Vue 3.4+\nUI 库：Element Plus 2.5+\n状态管理：Pinia\n构建工具：Vite 5\n语言：TypeScript\n兼容性：Chrome, Firefox, Safari, Edge', '/images/product1.jpg', 'Vue', 1),
(2, 'React 企业级后台管理系统', '基于 React 18 + Ant Design 5 的企业级后台管理模板，包含权限管理、数据可视化等高级功能。', '专业的企业级后台管理系统源码，采用最新的 React 18 技术栈。\n\n核心功能：\n• RBAC 权限管理（用户/角色/菜单）\n• 数据可视化大屏（ECharts）\n• 国际化多语言支持\n• 动态路由与菜单\n• 文件上传与管理\n• 系统监控与日志\n\n适用于快速搭建企业后台管理系统，节省开发时间。', '框架：React 18.2+\nUI 库：Ant Design 5.12+\n状态管理：Zustand\n路由：React Router 6\n图表：ECharts 5\n构建：Vite 5', '/images/product2.jpg', 'React', 1),
(3, 'Python FastAPI 微服务架构', '基于 FastAPI 的微服务后端架构，包含用户服务、商品服务、订单服务，支持 Docker 部署。', '企业级 Python FastAPI 微服务架构源码，采用领域驱动设计（DDD）思想。\n\n架构特点：\n• 服务拆分：用户服务、商品服务、订单服务\n• API 网关统一入口\n• JWT 认证与权限控制\n• 数据库迁移（Alembic）\n• Redis 缓存集成\n• Docker Compose 一键部署\n• 完善的接口文档（Swagger）\n\n适合中大型项目后端架构参考。', '语言：Python 3.11+\n框架：FastAPI 0.109+\n数据库：PostgreSQL + SQLAlchemy\n缓存：Redis 7\n消息队列：RabbitMQ\n容器化：Docker + Docker Compose', '/images/product3.jpg', 'Python', 0);
