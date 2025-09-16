export interface GrowCardItem {
  icon: string;
  title: string;
  value: number;
  color: string;
}

export const growCardList: GrowCardItem[] = [
  {
    title: '当日上报',
    icon: 'visit-count|svg',
    value: 0,
    color: 'green',
  },
  {
    title: '当月上报',
    icon: 'total-sales|svg',
    value: 0,
    color: 'blue',
  },
  {
    title: '当年上报',
    icon: 'download-count|svg',
    value: 0,
    color: 'orange',
  },
  {
    title: '已完成',
    icon: 'transaction|svg',
    value: 0,
    color: 'purple',
  },
  {
    title: '未完成',
    icon: 'transaction|svg',
    value: 0,
    color: 'purple',
  },
];

export const month = [
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月',
];

export const faultNAme = ['一般', '紧急', '危急'];

// export const typeNAme = ['危险化学品', '电气安全', '消防/应急', '机械伤害', '行为安全', '环保/节能', '职业健康', '标识/标志', '人机工程', 'PPE', '高风险作业', '特种设备', 'LOTO', '其他'];

export const RepairList = ['未完成', '完成', '延期'];
// export const RepairList = ['完成', '延期', '未完成'];

export const GDPSpeed = {
  '520000': 10, //贵州
  '540000': 10, //西藏
  '530000': 8.5, //云南
  '500000': 8.5, //重庆
  '360000': 8.5, //江西
  '340000': 8.0, //安徽
  '510000': 7.5, //四川
  '350000': 8.5, //福建
  '430000': 8.0, //湖南
  '420000': 7.5, //湖北
  '410000': 7.5, //河南
  '330000': 7.0, //浙江
  '640000': 7.5, //宁夏
  '650000': 7.0, //新疆
  '440000': 7.0, //广东
  '370000': 7.0, //山东
  '450000': 7.3, //广西
  '630000': 7.0, //青海
  '320000': 7.0, //江苏
  '140000': 6.5, //山西
  '460000': 7, // 海南
  '310000': 6.5, //上海
  '110000': 6.5, // 北京
  '130000': 6.5, // 河北
  '230000': 6, // 黑龙江
  '220000': 6, // 吉林
  '210000': 6.5, //辽宁
  '150000': 6.5, //内蒙古
  '120000': 5, // 天津
  '620000': 6, // 甘肃
  '610000': 8.5, // 甘肃
  '710000': 2.64, //台湾
  '810000': 3.0, //香港
  '820000': 4.7, //澳门
};

export const LabelsData = [
  {
    name: '',
    position: ['113.280637', '23.125178'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '广东',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['113.665412', '34.757975'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '河南',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['111.670801', '40.818311'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '内蒙古',
      direction: 'top',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['126.642464', '45.756967'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '黑龙江',
      direction: 'top',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['87.617733', '43.792818'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '新疆',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['114.298572', '30.584355'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '湖北',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['123.429096', '41.796767'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '辽宁',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['117.000923', '36.675807'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '山东',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['108.948024', '34.263161'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '陕西',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['121.472644', '31.231706'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '上海',
      direction: 'right',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['106.713478', '26.578343'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '贵州',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['106.504962', '29.533155'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '重庆',
      direction: 'right',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['91.132212', '29.660361'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '西藏',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['117.283042', '31.86119'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '安徽',
      direction: 'top',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['119.306239', '26.075302'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '福建',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['112.982279', '28.19409'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '湖南',
      direction: 'left',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['110.33119', '20.031971'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '海南',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['118.767413', '32.041544'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '江苏',
      direction: 'right',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['101.778916', '36.623178'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '青海',
      direction: 'left',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['108.320004', '22.82402'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '广西',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['106.278179', '38.46637'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '宁夏',
      direction: 'bottom',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['115.892151', '28.676493'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '江西',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['120.153576', '30.287459'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '浙江',
      direction: 'bottom',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['114.502461', '38.045474'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '河北',
      direction: 'right',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['113.54909', '22.198951'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '澳门',
      direction: 'bottom',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['121.509062', '25.044332'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '台湾',
      direction: 'bottom',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['114.173355', '22.320048'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '香港',
      direction: 'right',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['103.823557', '36.058039'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '甘肃',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['104.065735', '30.659462'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '四川',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['125.3245', '43.886841'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '吉林',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['117.190182', '39.125596'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '天津',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['102.712251', '25.040609'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '云南',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['116.405285', '39.904989'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '北京',
      direction: 'top',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
  {
    name: '',
    position: ['112.549248', '37.857014'],
    zooms: [4, 13],
    zIndex: 1,
    opacity: 1,
    text: {
      content: '山西',
      direction: 'center',
      offset: [0, 0],
      zooms: [3, 20],
      style: {
        fontSize: 12,
        fillColor: '#555',
        // strokeColor: '#666',
        // fontWeight: 'normal',
        // strokeWidth: 0,
      },
    },
  },
];
