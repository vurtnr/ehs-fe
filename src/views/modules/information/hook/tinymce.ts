import { reactive, ref } from 'vue';
import { useGlobSetting } from '/@/hooks/setting';
import { uploadSingleFile } from '../service';
import { useMessage } from '/@/hooks/web/useMessage';
export const useTnymce = () => {
  const { createMessage } = useMessage();
  const infoContent = ref<string>('');
  const { globalLocation } = useGlobSetting();
  //自定义图片上传
  const example_image_upload_handler = (blobInfo) =>
    new Promise(async (resolve) => {
      let fd = new FormData();
      if (blobInfo.blob().size / 1024 / 1024 >= 3) {
        createMessage.error('上传失败，图片大小请控制在 3M 以内');
        return;
      }
      fd.append('image', blobInfo.blob());
      const imgs = await uploadSingleFile(fd);
      const imgUrl = globalLocation + imgs;
      resolve(imgUrl);
    });
  // 自定义视频上传
  const example_media_upload_handler = (blobInfo) =>
    new Promise(async (resolve) => {
      let fd = new FormData();
      if (blobInfo.blob().size / 1024 / 1024 >= 20) {
        createMessage.error('上传失败，视频大小请控制在 20M 以内');
        return;
      }
      fd.append('media', blobInfo.blob());
      const media = await uploadSingleFile(fd);
      const imgUrl = globalLocation + media;
      resolve(imgUrl);
    });
  const apiKey = ref<string>('wjng3176mtgyl9q00qvapvasmb74ova72qpzzg4xfhsq673h');
  const init = reactive({
    selector: '#textarea', // change this value according to your HTML
    content_css: 'tinymce-5', //主题tinymce-5-dark || tinymce-5 || default || writer || document || dark
    custom_undo_redo_levels: 50, //回退数量
    end_container_on_empty_block: true, //块级文本是否换行
    keep_styles: true, //回车是否保存原有样式，例如code块回车是否截断
    menubar: false, //是否开启顶部菜单 > false 关闭菜单 |  'edit insert view format table tools help' 菜单按照这里排序
    toolbar_mode: 'wrap', //功能栏是否换行 > | wrap 换行  | scrolling 滚动 | sliding 省略
    toolbar_location: 'top', //菜单栏位置 > bottom 底部 | top 顶部
    style_formats_merge: true, //是否开启默认功能
    elementpath: false, //是否展示编辑层级  > p span
    image_advtab: true, //允许插入和显示GIF图片
    auto_focus: true, //auto_focus为true打开自定聚焦，即一进入鼠标焦点就存在
    // readonly: true, //只读属性 true 禁用编辑功能
    // resize: true, //调整宽高 > true 调整高 | false 不可调整宽高 | both 宽高可调
    language_url: new URL('../../../../../public/zh-Hans/langs/zh-Hans.js', import.meta.url).href, // 中文语言包路径
    language: 'zh-Hans', //语言类型
    placeholder: '请输入资讯内容！', //textarea中的提示信息
    paste_data_images: true,
    min_width: 320,
    min_height: 220,
    height: 360, //注：引入autoresize插件时，此属性失效
    resize: 'both', //编辑器宽高是否可变，false-否,true-高可变，'both'-宽高均可，注意引号
    branding: false, //tiny技术支持信息是否显示
    statusbar: false, //最下方的元素路径和字数统计那一栏是否显示
    // elementpath: false, //元素路径是否显示
    block_unsupported_drop: true,
    extended_valid_elements:
      'img[style|class|src|border|alt|title|hspace|vspace|width|height|align|name|loading]',
    font_formats:
      '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋体=FangSong,serif;黑体=SimHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;', //字体样式
    plugins: 'lists image media table textcolor wordcount contextmenu',
    toolbar: [
      'undo redo | formatselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | image ',
      // 'undo redo | formatselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | image | media',
    ],
    //自定义图片上传
    images_upload_handler: example_image_upload_handler,
    // 自定义视频上传
    media_upload_handler: example_media_upload_handler,
    // video_template_callback: function(data) {
    //   return '<video width="' + data.width + '" height="' + data.height 
    //   + '"' + (data.poster ? ' poster="' + data.poster + '"' : '')
    //   + ' controls="controls">\n' + '<source src="' + data.source1 + '"' 
    //   + (data.source1mime ? ' type="' + data.source1mime + '"' : '') + ' />\n' 
    //   + (data.source2 ? '<source src="' + data.source2 + '"' 
    //   + (data.source2mime ? ' type="' + data.source2mime + '"' : '') + ' />\n' : '') 
    //   + '</video>';
    // }
  });

  return {
    apiKey,
    init,
    infoContent,
  };
};
