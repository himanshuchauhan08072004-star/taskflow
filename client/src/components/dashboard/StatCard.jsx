import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function StatCard({ icon: Icon, label, value, suffix = '', accentColor = '#8b5cf6', index = 0, progress = null }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="card-gradient-border glass rounded-[24px] shadow-soft hover:shadow-soft-hover cursor-default relative"
      style={{
        padding: '28px',
        height: '150px',
        transition: 'box-shadow 300ms ease',
      }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
        <div
          className="rounded-full flex items-center justify-center"
          style={{ width: '40px', height: '40px', backgroundColor: `${accentColor}1a` }}
        >
          <Icon className="w-[18px] h-[18px]" style={{ color: accentColor }} />
        </div>

        {progress !== null && (
          <span
            className="font-semibold"
            style={{ fontSize: '13px', color: accentColor }}
          >
            {progress}%
          </span>
        )}
      </div>

      <div
        className="font-bold text-white tracking-tight"
        style={{ fontSize: '42px', lineHeight: 1 }}
      >
        <AnimatedCounter value={value} suffix={suffix} />
      </div>
      <div
        className="text-text-secondary font-medium"
        style={{ fontSize: '14px', marginTop: '8px' }}
      >
        {label}
      </div>
    </motion.div>
  );
}
