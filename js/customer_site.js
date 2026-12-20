const CUSTOMER_SITES = {
    hongniu: {
        api: 'https://www.hongniuzy2.com/api.php/provide/vod',
        name: '红牛资源',
    },
    hongniu_hls: {
        api: 'https://www.hongniuzy2.com/api.php/provide/vod/from/hnm3u8',
        name: '红牛资源(hls)',
    },
    hongniu3: {
        api: 'https://www.hongniuzy3.com/api.php/provide/vod',
        name: '红牛资源③',
    },
    jisu: {
        api: 'https://jszyapi.com/api.php/provide/vod',
        name: '极速资源',
    },
    huya: {
        api: 'https://www.huyaapi.com/api.php/provide/vod',
        name: '虎牙资源',
    },
    wujin: {
        api: 'https://api.wujinapi.com/api.php/provide/vod',
        name: '无尽资源',
    },
    wujin_mirror: {
        api: 'https://api.wujinapi.me/api.php/provide/vod',
        name: '无尽资源(镜像)',
    },
    wujin2: {
        api: 'https://api.wujinapi.cc/api.php/provide/vod',
        name: '无尽资源②',
    },
    wujin3: {
        api: 'https://api.wujinapi.net/api.php/provide/vod',
        name: '无尽资源③',
    },
    zuida: {
        api: 'http://api.zuidapi.com/api.php/provide/vod',
        name: '最大资源',
    },
    zuida_mirror: {
        api: 'http://zuidazy.me/api.php/provide/vod',
        name: '最大资源(镜像)',
    },
    haohua: {
        api: 'https://hhzyapi.com/api.php/provide/vod',
        name: '豪华资源',
    },
    guangsu: {
        api: 'https://api.guangsuapi.com/api.php/provide/vod',
        name: '光速资源',
    },
    guangsu_hls: {
        api: 'http://api.guangsuapi.com/api.php/provide/vod/from/gsm3u8',
        name: '光速资源(hls)',
    },
    jinying: {
        api: 'https://jyzyapi.com/provide/vod/from/jinyingyun/at/json',
        name: '金鹰点播',
    },
    jinying_hls: {
        api: 'http://jyzyapi.com/provide/vod/from/jinyingm3u8',
        name: '金鹰资源(hls)',
    },
    jinying2: {
        api: 'https://jinyingzy.com/api.php/provide/vod',
        name: '金鹰点播②',
    },
    jinying3: {
        api: 'https://jyzyapi.com/provide/vod',
        name: '金鹰点播③',
    },
    maotai: {
        api: 'https://caiji.maotaizy.cc/api.php/provide/vod',
        name: '茅台资源',
    },
    maoyan: {
        api: 'https://api.maoyanapi.top/api.php/provide/vod',
        name: '猫眼资源',
    },
    feifan: {
        api: 'https://api.ffzyapi.com/api.php/provide/vod',
        name: '非凡资源',
    },
    feifan2: {
        api: 'https://ffzy5.tv/api.php/provide/vod',
        name: '非凡资源②',
    },
    iqiyi: {
        api: 'https://iqiyizyapi.com/api.php/provide/vod',
        name: '爱奇艺资源',
    },
    modu: {
        api: 'https://www.mdzyapi.com/api.php/provide/vod',
        name: '魔都资源',
    },
    modu_b: {
        api: 'https://mdzyapi.com/api.php/provide/vod',
        name: '魔都资源(b)',
    },
    modu_c: {
        api: 'https://caiji.moduapi.cc/api.php/provide/vod',
        name: '魔都资源(c)',
    },
    modu_anime: {
        api: 'https://caiji.moduapi.cc/api.php/provide/vod/from/mdm3u8',
        name: '魔都动漫',
    },
    zy360: {
        api: 'https://360zy.com/api.php/provide/vod',
        name: '360资源',
    },
    zy360_mirror: {
        api: 'https://360zyzz.com/api.php/provide/vod',
        name: '360资源(镜像)',
    },
    uku: {
        api: 'https://api.ukuapi88.com/api.php/provide/vod',
        name: 'U酷影视',
    },
    baidu: {
        api: 'https://api.apibdzy.com/api.php/provide/vod',
        name: '百度云资源',
    },
    muji: {
        api: 'https://mujiziyuan00.com/api.php/provide/vod',
        name: '母鸡资源',
    },
    muji_mirror: {
        api: 'https://mujiziyuan01.com/api.php/provide/vod',
        name: '母鸡资源(镜像)',
    },
    muji_main: {
        api: 'https://mujiziyuan.com/api.php/provide/vod',
        name: '母鸡资源(主站)',
    },
    niuniu: {
        api: 'https://api.niuniuzy.me/api.php/provide/vod',
        name: '牛牛资源',
    },
    yaya: {
        api: 'https://cj.yayazy.net/api.php/provide/vod',
        name: '鸭鸭资源',
    },
    shandian: {
        api: 'https://sdzyapi.com/api.php/provide/vod',
        name: '闪电资源',
    },
    tianya: {
        api: 'https://tyyszy.com/api.php/provide/vod',
        name: '天涯资源',
    },
    tianya2: {
        api: 'https://tyyszyapi.com/api.php/provide/vod',
        name: '天涯资源②',
    }
};

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}
