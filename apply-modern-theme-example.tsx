/**
 * 应用现代主题的示例代码
 * 这个文件展示了如何在现有项目中应用现代商务风格主题
 */

import React from 'react';
import { ThemeProvider } from 'antd-style';

// 现代主题配置
const modernTheme = {
  components: {
    Descriptions: {
      titleMarginBottom: 10
    },
    Button: {
      borderRadius: 6,
      colorPrimary: '#3b82f6',
      colorPrimaryHover: '#2563eb',
      colorPrimaryActive: '#1d4ed8'
    },
    Card: {
      borderRadius: 12,
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      boxShadowHover: '0 8px 24px rgba(0,0,0,0.1)'
    }
  },
  token: {
    // 主色调
    colorPrimary: '#3b82f6',
    colorLink: '#3b82f6',
    colorBgTextHover: '#eff6ff',

    // 中性色
    colorText: '#334155',
    colorTextSecondary: '#64748b',
    colorTextTertiary: '#94a3b8',
    colorTextQuaternary: '#cbd5e1',

    // 背景色
    colorBgContainer: '#ffffff',
    colorBgLayout: '#f8fafc',
    colorBgElevated: '#ffffff',
    colorBgSpotlight: '#f1f5f9',

    // 边框色
    colorBorder: '#e2e8f0',
    colorBorderSecondary: '#f1f5f9',

    // 功能色
    colorSuccess: '#22c55e',
    colorWarning: '#f59e0b',
    colorError: '#dc2626',
    colorInfo: '#3b82f6',

    // 字体
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: 14,
    fontSizeSM: 12,
    fontSizeLG: 16,
    fontSizeXL: 18,
    fontSizeHeading1: 38,
    fontSizeHeading2: 30,
    fontSizeHeading3: 24,
    fontSizeHeading4: 20,
    fontSizeHeading5: 16,

    // 间距
    marginXXS: 4,
    marginXS: 8,
    marginSM: 12,
    margin: 16,
    marginMD: 20,
    marginLG: 24,
    marginXL: 32,
    marginXXL: 48,

    // 圆角
    borderRadius: 6,
    borderRadiusSM: 4,
    borderRadiusLG: 8,
    borderRadiusXS: 2,

    // 阴影
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    boxShadowSecondary: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    boxShadowTertiary: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
  }
};

// 更新rootStore中的主题配置示例
const updateRootStoreTheme = () => {
  // 在实际项目中，这通常是通过zustand的set方法更新
  return {
    _themeColor: {
      colorPrimary: '#3b82f6',
      colorBgTextHover: '#eff6ff'
    }
  };
};

// 应用现代主题的包装组件
export const ModernThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider theme={modernTheme}>
      {children}
    </ThemeProvider>
  );
};

// 自定义样式hook示例
export const useModernStyles = () => {
  // 在实际项目中，可以使用antd-style的createStyles
  return {
    card: {
      borderRadius: 12,
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
      }
    },
    buttonPrimary: {
      background: '#3b82f6',
      color: '#ffffff',
      border: 'none',
      borderRadius: 6,
      padding: '8px 16px',
      fontWeight: 500,
      fontSize: 14,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&:hover': {
        background: '#2563eb'
      },
      '&:active': {
        background: '#1d4ed8'
      }
    },
    textTitle: {
      fontSize: 15,
      fontWeight: 600,
      color: '#1e293b',
      lineHeight: 1.4
    },
    textSubtitle: {
      fontSize: 13,
      fontWeight: 500,
      color: '#475569',
      lineHeight: 1.5
    },
    textCaption: {
      fontSize: 12,
      fontWeight: 400,
      color: '#64748b',
      lineHeight: 1.5
    },
    price: {
      fontSize: 20,
      fontWeight: 600,
      color: '#dc2626',
      lineHeight: 1
    }
  };
};

// 现代风格卡片组件示例
export const ModernCard: React.FC<{
  imageUrl?: string;
  title: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  onClick?: () => void;
}> = ({ imageUrl, title, subtitle, price, originalPrice, onClick }) => {
  const styles = useModernStyles();

  return (
    <div style={styles.card} onClick={onClick}>
      {imageUrl && (
        <div style={{
          width: '100%',
          height: 200,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '8px 8px 0 0'
        }} />
      )}
      <div style={{ padding: 16 }}>
        <div style={styles.textTitle}>{title}</div>
        {subtitle && <div style={styles.textSubtitle}>{subtitle}</div>}
        <div style={{ marginTop: 12 }}>
          <span style={styles.price}>¥{price.toFixed(2)}</span>
          {originalPrice && originalPrice > price && (
            <span style={{
              fontSize: 14,
              color: '#94a3b8',
              textDecoration: 'line-through',
              marginLeft: 8
            }}>
              ¥{originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <button style={{ ...styles.buttonPrimary, marginTop: 16, width: '100%' }}>
          加入购物车
        </button>
      </div>
    </div>
  );
};

// 使用示例
export const ModernThemeExample: React.FC = () => {
  return (
    <ModernThemeProvider>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: 20,
        background: '#f8fafc'
      }}>
        <h1 style={{ color: '#1e293b', marginBottom: 24 }}>现代商务风格示例</h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20
        }}>
          <ModernCard
            imageUrl="https://via.placeholder.com/400x300"
            title="高端商务笔记本电脑"
            subtitle="轻薄便携，性能强劲"
            price={8999}
            originalPrice={9999}
          />
          <ModernCard
            imageUrl="https://via.placeholder.com/400x300"
            title="无线蓝牙耳机"
            subtitle="降噪版，长续航"
            price={599}
          />
          <ModernCard
            imageUrl="https://via.placeholder.com/400x300"
            title="智能手表"
            subtitle="健康监测，运动模式"
            price={1299}
            originalPrice={1499}
          />
        </div>
      </div>
    </ModernThemeProvider>
  );
};

export default ModernThemeExample;