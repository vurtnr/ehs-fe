import type { App } from 'vue';
import { Button } from './Button';
import {
  Input,
  Layout,
  Card,
  Divider,
  Radio,
  Progress,
  Upload,
  DatePicker,
  Tag,
  Switch,
  InputNumber,
  Popover,
} from 'ant-design-vue';

export function registerGlobComp(app: App) {
  app
    .use(Input)
    .use(Button)
    .use(Layout)
    .use(Card)
    .use(Divider)
    .use(Radio)
    .use(Progress)
    .use(Upload)
    .use(DatePicker)
    .use(Tag)
    .use(Switch)
    .use(InputNumber)
    .use(Popover);
}
