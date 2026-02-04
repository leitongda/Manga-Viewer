#!/bin/bash

echo "🚀 启动漫画展示项目..."
echo ""
echo "📚 项目说明："
echo "  - 访问地址: http://localhost:3000"
echo "  - 漫画目录: public/manga/"
echo "  - 支持格式: jpg, jpeg, png, gif, webp, svg"
echo ""
echo "📂 目录结构："
echo "  public/manga/"
echo "    └── [漫画系列名]/"
echo "        └── [章节名]/"
echo "            └── 001.jpg (页面文件)"
echo ""
echo "🎨 已创建示例漫画："
echo "  - sample-manga-1 (2章)"
echo "  - sample-manga-2 (1章)"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "----------------------------------------"
echo ""

# 启动开发服务器
npm run dev
