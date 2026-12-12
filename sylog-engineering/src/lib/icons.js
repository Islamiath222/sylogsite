import {
  FiShield, FiTarget, FiCpu, FiUsers, FiGlobe, FiHeart, FiRefreshCw, FiCompass, FiLink, FiSliders,
  FiTrendingUp, FiSearch, FiRadio, FiDatabase, FiMap, FiEye, FiActivity, FiBarChart2, FiLayers,
  FiAlertTriangle, FiDollarSign,
} from 'react-icons/fi';

const map = {
  FiShield, FiTarget, FiCpu, FiUsers, FiGlobe, FiHeart, FiRefreshCw, FiCompass, FiLink, FiSliders,
  FiTrendingUp, FiSearch, FiRadio, FiDatabase, FiMap, FiEye, FiActivity, FiBarChart2, FiLayers,
  FiAlertTriangle, FiDollarSign,
};
export const getIcon = (name) => map[name] || FiTarget;
