export interface SkillItem {
  name: string;
  category: string;
  iconType: 'devicon' | 'svg';
  iconClass?: string;
  svgPath?: string;
  svgViewBox?: string;
  svgColor?: string;
  darkInvert?: boolean;
}

export interface CaseStudy {
  id: string;
  categoryId: string;
  categoryEn: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  problemId: string;
  problemEn: string;
  solutionId: string;
  solutionEn: string;
  impactId: string[];
  impactEn: string[];
  stack: string[];
  liveUrl: string;
  secondaryUrl?: string;
  secondaryLabelId?: string;
  secondaryLabelEn?: string;
  buttonLabelId: string;
  buttonLabelEn: string;
  posUrl?: string;
  posLabelId?: string;
  posLabelEn?: string;
  posCredentials?: { role: string; username: string; password: string }[];
  previewType: 'nylekitho' | 'situsindo' | 'tjakra' | 'courtfinderr';
}

export interface Testimonial {
  quoteId: string;
  quoteEn: string;
  author: string;
  roleId: string;
  roleEn: string;
  project: string;
}

export const skillsList: SkillItem[] = [
  {
    name: 'HTML5',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#E34F26',
    svgPath: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#1572B6',
    svgPath: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#06B6D4',
    svgPath: 'M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z',
  },
  {
    name: 'Bootstrap 5',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#7952B3',
    svgPath: 'M11.77 11.24H9.956V8.202h2.152c1.17 0 1.834.522 1.834 1.466 0 1.008-.773 1.572-2.174 1.572zm.324 1.206H9.957v3.348h2.231c1.459 0 2.232-.585 2.232-1.685s-.795-1.663-2.326-1.663zM24 11.39v1.218c-1.128.108-1.817.944-2.226 2.268-.407 1.319-.463 2.937-.42 4.186.045 1.3-.968 2.5-2.337 2.5H4.985c-1.37 0-2.383-1.2-2.337-2.5.043-1.249-.013-2.867-.42-4.186-.41-1.324-1.1-2.16-2.228-2.268V11.39c1.128-.108 1.819-.944 2.227-2.268.408-1.319.464-2.937.42-4.186-.045-1.3.968-2.5 2.338-2.5h14.032c1.37 0 2.382 1.2 2.337 2.5-.043 1.249.013 2.867.42 4.186.409 1.324 1.098 2.16 2.226 2.268zm-7.927 2.817c0-1.354-.953-2.333-2.368-2.488v-.057c1.04-.169 1.856-1.135 1.856-2.213 0-1.537-1.213-2.538-3.062-2.538h-4.16v10.172h4.181c2.218 0 3.553-1.086 3.553-2.876z',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#F7DF1E',
    svgPath: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#3178C6',
    svgPath: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.919.406 1.349.626.43.221.81.473 1.142.756.332.283.597.608.795.976.197.368.296.798.296 1.29 0 .563-.111 1.064-.334 1.503a3.175 3.175 0 0 1-.918 1.106c-.391.298-.855.524-1.392.677a6.44 6.44 0 0 1-1.75.23c-.33 0-.668-.021-1.015-.062a9.06 9.06 0 0 1-1.017-.188 7.51 7.51 0 0 1-.922-.293 4.307 4.307 0 0 1-.735-.377v-2.553c.248.19.518.356.81.5.291.143.591.265.9.365.308.1.618.177.93.23.311.053.613.08.905.08.321 0 .61-.027.868-.081a2.01 2.01 0 0 0 .647-.246c.177-.11.314-.247.41-.411a1.073 1.073 0 0 0 .144-.56c0-.213-.059-.406-.177-.579a1.883 1.883 0 0 0-.493-.48 4.496 4.496 0 0 0-.749-.423 15.887 15.887 0 0 0-.949-.409 11.17 11.17 0 0 1-1.29-.608 4.262 4.262 0 0 1-1.045-.768 3.243 3.243 0 0 1-.699-1.005 3.192 3.192 0 0 1-.252-1.316c0-.544.113-1.031.34-1.463.226-.431.535-.797.926-1.097a4.28 4.28 0 0 1 1.377-.688 5.93 5.93 0 0 1 1.693-.235zm-9.035.162h3.43v2.138H8.62v8.738H6.017v-8.738H2.587V9.912z',
  },
  {
    name: 'React',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#61DAFB',
    svgPath: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.862.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.863-.372-.64-.71-1.29-1.018-1.946.308-.655.646-1.31 1.013-1.95.38-.66.773-1.288 1.18-1.87.728-.063 1.466-.097 2.21-.097zm-3.635.467c-.482.682-.94 1.4-1.37 2.14-.426.74-.814 1.49-1.163 2.244-.35-.753-.738-1.503-1.164-2.244-.43-.74-.888-1.458-1.37-2.14.96-.235 2.005-.416 3.106-.534.66-.905 1.345-1.726 2.035-2.446-.024.663-.044 1.326-.074 1.98zm7.265 0c-.03-.654-.05-1.317-.074-1.98.69.72 1.375 1.54 2.035 2.446 1.1.118 2.146.3 3.106.534-.482.682-.94 1.4-1.37 2.14-.426.74-.814 1.49-1.164 2.244-.35-.753-.737-1.503-1.163-2.244-.43-.74-.888-1.458-1.37-2.14zM4.74 9.21c.342.73.72 1.46 1.132 2.176.41.716.847 1.404 1.305 2.062-.458.658-.894 1.346-1.305 2.062-.412.716-.79 1.446-1.132 2.176-2.226-.735-3.643-1.77-3.643-2.682 0-.912 1.417-1.947 3.643-2.682zm14.52 0c2.226.735 3.643 1.77 3.643 2.682 0 .912-1.417 1.947-3.643 2.682-.342-.73-.72-1.46-1.132-2.176-.41-.716-.847-1.404-1.305-2.062.458-.658.894-1.346 1.305-2.062.412-.716.79-1.446 1.132-2.176z',
  },
  {
    name: 'Next.js',
    category: 'Fullstack',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#0F172A',
    darkInvert: true,
    svgPath: 'M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z',
  },
  {
    name: 'Astro',
    category: 'Frontend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#FF5D01',
    svgPath: 'M8.358 20.162c-1.186-1.07-1.532-3.316-1.038-4.944.856 1.026 2.043 1.352 3.272 1.535 1.897.283 3.76.177 5.522-.678.202-.098.388-.229.608-.36.166.473.209.95.151 1.437-.14 1.185-.738 2.1-1.688 2.794-.38.277-.782.525-1.175.787-1.205.804-1.531 1.747-1.078 3.119l.044.148a3.158 3.158 0 0 1-1.407-1.188 3.31 3.31 0 0 1-.544-1.815c-.004-.32-.004-.642-.048-.958-.106-.769-.472-1.113-1.161-1.133-.707-.02-1.267.411-1.415 1.09-.012.053-.028.104-.045.165h-.002zm-5.961-4.445s3.24-1.575 6.49-1.575l2.451-7.565c.092-.366.36-.614.662-.614.302 0 .57.248.662.614l2.45 7.565c3.85 0 6.491 1.575 6.491 1.575L16.088.727C15.93.285 15.663 0 15.303 0H8.697c-.36 0-.615.285-.784.727l-5.516 14.99z',
  },
  {
    name: 'PHP',
    category: 'Backend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#777BB4',
    svgPath: 'M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z',
  },
  {
    name: 'Laravel',
    category: 'Backend',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#FF2D20',
    svgPath: 'M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L4.863.162a.375.375 0 01.376 0L9.57 2.656h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.331-2.493a.377.377 0 01.376 0l4.331 2.493c.016.01.028.021.041.032.012.008.025.016.037.028.012.013.021.028.033.043.007.012.018.021.025.033.01.02.017.038.024.059.003.012.01.021.013.032zM22.9 10.46V6.18l-1.515.872-2.062 1.187v4.281l3.577-2.06zm-4.33 7.752v-4.287l-2.028 1.162-6.425 3.671v4.326l8.453-4.872zM1.097 3.627v14.585l8.268 4.763v-4.325l-4.33-2.452-.003-.002-.004-.002c-.014-.01-.026-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.028-.031-.041-.01-.012-.021-.022-.028-.035l-.002-.004a.394.394 0 01-.022-.055c-.005-.013-.013-.024-.017-.037l-.001-.003a.373.373 0 01-.012-.094V6.235L2.61 4.498 1.097 3.627zm3.954-2.71L1.475 2.976l3.576 2.058 3.577-2.058L5.051.917zM6.96 15.05l2.062-1.187V3.627L7.508 4.498 5.446 5.685v9.969l1.514-.604zm11.61-11.497l-3.577 2.059 3.576 2.058 3.577-2.058-3.576-2.059zm-.377 4.762L16.13 7.128l-1.514-.871v4.281l2.062 1.187 1.515.871V8.315zm-8.454 9.784l5.66-3.235 2.791-1.595-3.573-2.058-4.142 2.385-4.311 2.482 3.575 2.021z',
  },
  {
    name: 'C#',
    category: 'Backend',
    iconType: 'devicon',
    iconClass: 'devicon-csharp-plain colored',
  },
  {
    name: 'MySQL',
    category: 'Database',
    iconType: 'devicon',
    iconClass: 'devicon-mysql-original colored',
  },
  {
    name: 'phpMyAdmin',
    category: 'Database Admin',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#6C78AF',
    svgPath: 'M5.463 3.476C6.69 5.225 7.497 7.399 7.68 9.798a12.9 12.9 0 0 1-.672 5.254 4.29 4.29 0 0 1 2.969-1.523c.05-.004.099-.006.148-.008.08-.491.47-3.45-.977-6.68-1.068-2.386-3-3.16-3.685-3.365Zm1.777.037s2.406 1.066 3.326 5.547c.607 2.955.049 4.836-.402 5.773a7.347 7.347 0 0 1 4.506-1.994c.86-.065 1.695.02 2.482.233-.1-.741-.593-3.414-2.732-5.92-3.263-3.823-7.18-3.64-7.18-3.64Zm14.817 9.701-17.92 3.049a2.284 2.284 0 0 1 1.535 2.254 2.31 2.31 0 0 1-.106.61c.055-.027 2.689-1.275 6.342-2.034 3.238-.673 5.723-.36 6.285-.273a6.46 6.46 0 0 1 3.864-3.606zm-6.213 4.078c-2.318 0-4.641.495-6.614 1.166-2.868.976-2.951 1.348-5.55 1.043C1.844 19.286 0 18.386 0 18.386s2.406 1.97 4.914 2.127c1.986.125 3.505-.822 5.315-1.414 2.661-.871 4.511-.97 6.253-.975C19.361 18.116 24 19.353 24 19.353s-2.11-1.044-5.033-1.72a13.885 13.885 0 0 0-3.123-.34Z',
  },
  {
    name: 'SQL Server',
    category: 'Database',
    iconType: 'devicon',
    iconClass: 'devicon-microsoftsqlserver-plain colored',
  },
  {
    name: 'Firebase',
    category: 'Cloud & DB',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#DD2C00',
    svgPath: 'M19.455 8.369c-.538-.748-1.778-2.285-3.681-4.569-.826-.991-1.535-1.832-1.884-2.245a146 146 0 0 0-.488-.576l-.207-.245-.113-.133-.022-.032-.01-.005L12.57 0l-.609.488c-1.555 1.246-2.828 2.851-3.681 4.64-.523 1.064-.864 2.105-1.043 3.176-.047.241-.088.489-.121.738-.209-.017-.421-.028-.632-.033-.018-.001-.035-.002-.059-.003a7.46 7.46 0 0 0-2.28.274l-.317.089-.163.286c-.765 1.342-1.198 2.869-1.252 4.416-.07 2.01.477 3.954 1.583 5.625 1.082 1.633 2.61 2.882 4.42 3.611l.236.095.071.025.003-.001a9.59 9.59 0 0 0 2.941.568q.171.006.342.006c1.273 0 2.513-.249 3.69-.742l.008.004.313-.145a9.63 9.63 0 0 0 3.927-3.335c1.01-1.49 1.577-3.234 1.641-5.042.075-2.161-.643-4.304-2.133-6.371m-7.083 6.695c.328 1.244.264 2.44-.191 3.558-1.135-1.12-1.967-2.352-2.475-3.665-.543-1.404-.87-2.74-.974-3.975.48.157.922.366 1.315.622 1.132.737 1.914 1.902 2.325 3.461zm.207 6.022c.482.368.99.712 1.513 1.028-.771.21-1.565.302-2.369.273a8 8 0 0 1-.373-.022c.458-.394.869-.823 1.228-1.279zm1.347-6.431c-.516-1.957-1.527-3.437-3.002-4.398-.647-.421-1.385-.741-2.194-.95.011-.134.026-.268.043-.4.014-.113.03-.216.046-.313.133-.689.332-1.37.589-2.025.099-.25.206-.499.321-.74l.004-.008c.177-.358.376-.719.61-1.105l.092-.152-.003-.001c.544-.851 1.197-1.627 1.942-2.311l.288.341c.672.796 1.304 1.548 1.878 2.237 1.291 1.549 2.966 3.583 3.612 4.48 1.277 1.771 1.893 3.579 1.83 5.375-.049 1.395-.461 2.755-1.195 3.933-.694 1.116-1.661 2.05-2.8 2.708-.636-.318-1.559-.839-2.539-1.599.79-1.575.952-3.28.479-5.072zm-2.575 5.397c-.725.939-1.587 1.55-2.09 1.856-.081-.029-.163-.06-.243-.093l-.065-.026c-1.49-.616-2.747-1.656-3.635-3.01-.907-1.384-1.356-2.993-1.298-4.653.041-1.19.338-2.327.882-3.379.316-.07.638-.114.96-.131l.084-.002c.162-.003.324-.003.478 0 .227.011.454.035.677.07.073 1.513.445 3.145 1.105 4.852.637 1.644 1.694 3.162 3.144 4.515z',
  },
  {
    name: 'Figma',
    category: 'UI/UX Design',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#F24E1E',
    svgPath: 'M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z',
  },
  {
    name: 'Git',
    category: 'Version Control',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#F05032',
    svgPath: 'M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187',
  },
  {
    name: 'GitHub',
    category: 'Repository',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#0F172A',
    darkInvert: true,
    svgPath: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    name: 'Vercel',
    category: 'Deployment',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#0F172A',
    darkInvert: true,
    svgPath: 'M24 22.525H0l12-21.05 12 21.05z',
  },
  {
    name: 'Netlify',
    category: 'Deployment',
    iconType: 'svg',
    svgViewBox: '0 0 24 24',
    svgColor: '#00C7B7',
    svgPath: 'M6.49 19.04h-.23L5.13 17.9v-.23l1.73-1.71h1.2l.15.15v1.2L6.5 19.04ZM5.13 6.31V6.1l1.13-1.13h.23L8.2 6.68v1.2l-.15.15h-1.2L5.13 6.31Zm9.96 9.09h-1.65l-.14-.13v-3.83c0-.68-.27-1.2-1.1-1.23-.42 0-.9 0-1.43.02l-.07.08v4.96l-.14.14H8.9l-.13-.14V8.73l.13-.14h3.7a2.6 2.6 0 0 1 2.61 2.6v4.08l-.13.14Zm-8.37-2.44H.14L0 12.82v-1.64l.14-.14h6.58l.14.14v1.64l-.14.14Zm17.14 0h-6.58l-.14-.14v-1.64l.14-.14h6.58l.14.14v1.64l-.14.14ZM11.05 6.55V1.64l.14-.14h1.65l.14.14v4.9l-.14.14h-1.65l-.14-.13Zm0 15.81v-4.9l.14-.14h1.65l.14.13v4.91l-.14.14h-1.65l-.14-.14Z',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'nylekitho',
    categoryId: 'Fullstack Web & Sistem POS Real-Time',
    categoryEn: 'Fullstack Web & Real-Time POS System',
    titleId: 'E-Menu & Sistem POS Restoran Nasi Goreng Nylekitho',
    titleEn: 'E-Menu & POS System - Nasi Goreng Nylekitho Restaurant',
    summaryId:
      'Transformasi digital pemesanan meja berbasis QR Code yang terhubung langsung dengan dashboard kasir (POS) dapur secara real-time menggunakan Firebase Realtime Database.',
    summaryEn:
      'Digital transformation of QR Code table ordering seamlessly synchronized with the kitchen Point of Sale (POS) dashboard in real time using Firebase Realtime Database.',
    problemId:
      'Pencatatan pesanan manual menyebabkan antrean kasir menumpuk saat jam ramai serta sering terjadi kesalahan pencatatan level pedas dan topping tambahan.',
    problemEn:
      'Manual order taking caused cashier bottlenecks during peak hours and frequent errors in recording spice levels and extra toppings.',
    solutionId:
      'Membangun ekosistem dual-app: aplikasi pelanggan (nylekitho.netlify.app) untuk pemesanan mandiri via QR meja dan aplikasi kasir (nylekithopos.netlify.app) untuk manajemen status pesanan, meja, dan laporan penjualan.',
    solutionEn:
      'Engineered a dual-app ecosystem: a customer self-ordering web app (nylekitho.netlify.app) via table QR codes and a cashier dashboard (nylekithopos.netlify.app) for order status, table tracking, and sales reporting.',
    impactId: [
      'Memangkas waktu tunggu pencatatan pesanan hingga 60% saat jam operasional padat.',
      'Sinkronisasi data pesanan instan tanpa perlu refresh halaman menggunakan Firebase Realtime Database.',
      'Mengurangi kesalahan input kustomisasi menu dan level pedas hingga mendekati nol.',
    ],
    impactEn: [
      'Reduced order-taking wait times by up to 60% during peak operational hours.',
      'Instant order data synchronization without page reloads via Firebase Realtime Database.',
      'Eliminated manual errors in spice level and topping customizations.',
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript (ES6)', 'Firebase Realtime DB', 'Netlify'],
    liveUrl: 'https://nylekitho.netlify.app',
    secondaryUrl: 'https://nylekithopos.netlify.app',
    secondaryLabelId: 'Buka Dashboard POS',
    secondaryLabelEn: 'Open POS Dashboard',
    posUrl: 'https://nylekithopos.netlify.app',
    posLabelId: 'Sistem Manajemen / POS',
    posLabelEn: 'Management System / POS',
    posCredentials: [
      { role: 'Admin', username: 'admin', password: 'admin321' },
      { role: 'Kasir', username: 'kasir', password: '123456' },
    ],
    buttonLabelId: 'E-Menu Pelanggan',
    buttonLabelEn: 'Customer E-Menu',
    previewType: 'nylekitho',
  },
  {
    id: 'situsindo',
    categoryId: 'UI/UX Design & Digital Branding (MBKM 2025)',
    categoryEn: 'UI/UX Design & Digital Branding (MBKM 2025)',
    titleId: 'Redesign UI Website & Identitas Digital CV. Situsindo Prima',
    titleEn: 'Website UI Redesign & Digital Identity - CV. Situsindo Prima',
    summaryId:
      'Perancangan ulang antarmuka website profil perusahaan menggunakan pendekatan User-Centered Design (UCD), lengkap dengan prototipe interaktif Figma, manual book sistem, dan strategi konten.',
    summaryEn:
      'Comprehensive corporate website UI redesign applying User-Centered Design (UCD) principles, complete with an interactive Figma prototype, system manual book, and digital branding strategy.',
    problemId:
      'Tampilan website lama kurang responsif pada perangkat seluler dan struktur informasi layanan perusahaan sulit dipahami calon klien korporat.',
    problemEn:
      'The legacy website lacked mobile responsiveness and presented corporate service information in a cluttered layout that hindered client conversions.',
    solutionId:
      'Melakukan riset kebutuhan pengguna, menyusun wireframe hingga high-fidelity interactive prototype di Figma dengan hirarki visual modern, serta menyusun dokumentasi panduan penggunaan sistem.',
    solutionEn:
      'Conducted user needs research, crafted wireframes to high-fidelity interactive prototypes in Figma with clear visual hierarchy, and authored comprehensive user manual documentation.',
    impactId: [
      'Meningkatkan kejelasan alur navigasi layanan perusahaan berdasarkan evaluasi Usability Testing.',
      'Menghasilkan sistem desain terstandar yang siap diimplementasikan ke tahap produksi frontend.',
      'Memperkuat citra profesional perusahaan di ranah digital.',
    ],
    impactEn: [
      'Improved service navigation clarity validated through Usability Testing sessions.',
      'Delivered a standardized design system ready for production frontend implementation.',
      'Elevated corporate digital presence and brand credibility.',
    ],
    stack: ['Figma', 'User-Centered Design (UCD)', 'UI Prototyping', 'Usability Testing'],
    liveUrl: 'https://www.figma.com/design/vp6h9VUAPTdwuRAov1qpVD/Untitled?node-id=0-1&t=ukqDJpWkImhDOFZm-1',
    buttonLabelId: 'Periksa Situs/UI',
    buttonLabelEn: 'Inspect Site/UI',
    previewType: 'situsindo',
  },
  {
    id: 'tjakra',
    categoryId: 'Fullstack Web Application',
    categoryEn: 'Fullstack Web Application',
    titleId: 'Sistem Booking & Manajemen Kost - The Tjakra Mulawarman',
    titleEn: 'Boarding House Booking & Management System - The Tjakra Mulawarman',
    summaryId:
      'Platform reservasi kamar dan pengelolaan operasional properti hunian di Semarang dengan arsitektur modern berbasis Next.js, TypeScript, Laravel, dan Firebase.',
    summaryEn:
      'Room reservation and property operations management platform in Semarang built with Next.js, TypeScript, Laravel, and Firebase.',
    problemId:
      'Pengelolaan ketersediaan kamar, data penghuni, dan konfirmasi pemesanan masih tersebar di berbagai catatan terpisah.',
    problemEn:
      'Room availability tracking, tenant records, and booking confirmations were scattered across disconnected spreadsheets and chats.',
    solutionId:
      'Membangun portal terpadu untuk calon penghuni mengecek ketersediaan unit secara langsung dan melakukan booking, terintegrasi dengan panel manajemen pengelola.',
    solutionEn:
      'Developed a unified portal allowing prospective tenants to check real-time unit availability and submit bookings, integrated with a management dashboard.',
    impactId: [
      'Sentralisasi data ketersediaan kamar dan riwayat transaksi penghuni.',
      'Performa akses cepat dan SEO-friendly dengan arsitektur Next.js.',
    ],
    impactEn: [
      'Centralized unit availability data and tenant transaction history.',
      'Fast rendering and SEO-ready architecture powered by Next.js.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Firebase'],
    liveUrl: 'https://github.com/rzq321/portal-kost',
    buttonLabelId: 'Periksa Repositori',
    buttonLabelEn: 'Inspect Repository',
    previewType: 'tjakra',
  },
  {
    id: 'courtfinderr',
    categoryId: 'Enterprise Web & Distributed Systems',
    categoryEn: 'Enterprise Web & Distributed Systems',
    titleId: 'CourtFinderr - Sistem Reservasi Lapangan Olahraga',
    titleEn: 'CourtFinderr - Sports Court Reservation System',
    summaryId:
      'Aplikasi web pemesanan jadwal lapangan olahraga berbasis arsitektur terdistribusi menggunakan C# ASP.NET MVC, Entity Framework, dan SQL Server.',
    summaryEn:
      'Distributed sports court scheduling and booking web application engineered with C# ASP.NET MVC, Entity Framework, and SQL Server.',
    problemId:
      'Bentrok jadwal penyewaan lapangan akibat pemesanan manual dan keterlambatan pembaruan status slot waktu.',
    problemEn:
      'Double-booked court schedules resulting from manual reservations and delayed slot status updates.',
    solutionId:
      'Merancang validasi slot berbasis transaksi database SQL Server dan arsitektur terdistribusi untuk menjamin konsistensi jadwal secara real-time.',
    solutionEn:
      'Implemented transactional slot locking in SQL Server and distributed service layers to guarantee real-time schedule consistency.',
    impactId: [
      'Mencegah terjadinya double-booking pada jam yang sama secara sistematis.',
      'Struktur database relasional terintegrasi dengan Entity Framework.',
    ],
    impactEn: [
      'Systematically prevented double-booking conflicts across identical time slots.',
      'Clean relational data modeling powered by Entity Framework.',
    ],
    stack: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL Server'],
    liveUrl: 'https://github.com/rzq321',
    buttonLabelId: 'Periksa Kode Sumber',
    buttonLabelEn: 'Inspect Source Code',
    previewType: 'courtfinderr',
  },
];

export const testimonials: Testimonial[] = [
  {
    quoteId:
      'Sistem E-Menu QR dan kasir POS yang dikembangkan Mas Rizqi sangat membantu operasional harian warung kami. Pelanggan tinggal scan dari meja, pesanan langsung masuk ke kasir lengkap dengan catatan pedas dan topping tanpa salah catat lagi.',
    quoteEn:
      'The QR E-Menu and POS cashier system developed by Rizqi greatly streamlined our daily restaurant operations. Customers simply scan from their table, and orders arrive straight at the cashier with exact spice and topping notes.',
    author: 'Pengelola Operasional',
    roleId: 'Restoran Nasi Goreng Nylekitho',
    roleEn: 'Nasi Goreng Nylekitho Restaurant',
    project: 'E-Menu & POS Web System',
  },
  {
    quoteId:
      'Hasil perancangan ulang antarmuka website di Figma serta penyusunan materi digital selama program magang sangat rapi, terstruktur, dan mudah dipahami. Sangat membantu meningkatkan tampilan profesional perusahaan kami.',
    quoteEn:
      'The website UI redesign in Figma and digital branding deliverables during the internship were well-structured, clean, and intuitive. It significantly elevated our company’s professional online presence.',
    author: 'Tim Manajemen & Pembimbing',
    roleId: 'CV. Situsindo Prima',
    roleEn: 'CV. Situsindo Prima',
    project: 'UI/UX Redesign & Digital Branding',
  },
];
