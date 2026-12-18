import {createHash} from 'node:crypto'
import {dirname} from 'node:path'
import { renameSync, appendFileSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

const [target, ...options] = process.argv.slice(2)
const globalMode = target === '--global'
const locations = {codex:'.agents', claude:'.claude', gemini:'.gemini'}
const client = options[0] ?? 'codex'
if (globalMode && (options.length > 1 || !Object.hasOwn(locations,client))) {
  throw Error('Usage: node dist/install.mjs --global [codex|claude|gemini]')
}
const agents = globalMode ? [] : options
const names = new Map([['codex','AGENTS.md'],['claude','CLAUDE.md'],['gemini','GEMINI.md']])
if (!target || agents.some(a => !names.has(a)&&!['--check','--upgrade','--rollback'].includes(a))) throw Error('Usage: node dist/install.mjs <project> [codex] [claude] [gemini]')
const root = realpathSync(globalMode ? homedir() : target)
if (root === parse(root).root || (!globalMode && root === realpathSync(homedir())) || !lstatSync(root).isDirectory()) {
  throw Error('Enter the folder of a local project.')
}
const source = fileURLToPath(new URL('./.gogh/', import.meta.url))
const parents = globalMode ? [join(root,locations[client]),join(root,locations[client],'skills')] : []
const local = globalMode ? join(parents[1],'gogh') : join(root,'.gogh')
function inspect(file, directory=false) {
  const info = lstatSync(file,{throwIfNoEntry:false})
  if (info && !(directory ? info.isDirectory() : info.isFile() && info.nlink === 1)) {
    throw Error('Unsafe or linked path: ' + file)
  }
  return !!info
}
const release={"version":"3.0.1","recordVersion":1,"features":["global-install","lite","journeys","architecture","adapters","create","batch","evidence","visual","baseline","stress","inspection","benchmark","refinement","export","hooks","industry","upgrade"],"files":{"SKILL.md":"4592caafc55506f5c2fdee91d8b149f1054d16b7c29a8e32cd892a9bb4fbb98d","references/project.md":"9d80dac6159fd45969c46e5470cc6674f3ef03bfc4d3d3f9f2d219d45d4de207","references/accessibility.md":"41142c5f0f5b1fbfd834eb93f9431cf857e5fd1042e17b7fa42a09e1d40a61e9","references/migration.md":"f8cea0317f96de9c3ca821b25fc13e5cd2f3af990de9670073190ce45b9d34e2","references/preferences.md":"ed7b4c5c958fac13be5583e5e5380c16c06e7b639516c2aa03b0948980a44dbf","references/profiles.md":"651923bca7e8bc0954d022c66bf92cf4824cfd21721463d25917ef7b891e7f08","references/controls.md":"bda1ad66e130349a8e5211cabc15781e4ea91ea5f993be8ed00831b06ccf9fbe","references/restrictions.md":"103cb2733b0caf263096d6ccb252bdd19ad2f9e04f4dfb72e7bf1f521ba5fc10","references/visual-references.md":"229161e84bc609e0f01e8310fa8c0daa2db8edbf9e419f6f8a146a408fc10e79","references/inventory.md":"2328fc0b5f47e8018bddf199d5c461450eb58557388fff8d7aac7c8dad780f04","references/tokens.md":"a0c47c09b3aa63c887071813a32c3894c076a0ed8f31e80c56c62761f144b290","references/review.md":"5c5ce4fa8cf937908b1fc2609c2ba1320e4506fa4f121428c9f5a45ca5d01f2d","references/motion.md":"ef134027756655aefeb4e7431987895c06f3c3db619c62f74b7da936c258f76d","references/loading.md":"6959adfd33ada1fc6508947c530c38015050afd974d34335147f752f3515b663","references/empty-states.md":"a8a0e546478d809d546b66812bcea44ddf421a40c1303fca7891a93485f89579","references/errors.md":"3282d8ab7d57e7a9cb581f994d0c041b511df4b74595a266dd1a0bb10a8bf3be","references/notifications.md":"4d9e58dc93e0c322c094211358bfbea4160e1253b6f3ac6cc024c564da2e0fd4","references/confirmations.md":"d92d9a31c5355825a66daf76e8ddb98f3b1f8d990460fd2940ad5f9ee4643f56","references/surfaces.md":"ebe1a16bc2e673ec2f3e1186684b38651a254f7dcc5290748fe768ce03bae26e","references/navigation.md":"42f774290ba7f7d7652cabef17f3a57fd05a79139f7aded50c94bb7becf926a5","references/themes.md":"e5581310ebe7d4ea5b52c2a039879d0da7b828cd6043ed719044d6ac27ea62e5","references/borders.md":"e9040eb2253dec3dead429a365f498540705d945dc7ba26ca5eb5bc7451cea09","references/radii.md":"22c81568e48fa00ccb4714cdf0d382a8407250f9e804e5cb3c7b05012af64fb4","references/shadows.md":"0bc3242fe7eb73c5d3ec6af8b06c52bb0a3e0bf208f57408dcecf71accb2de55","references/icons.md":"5c1c7a2d186f8dfa093dacef4bf643ee0155d81da01b851901b6ec4340dddf21","references/dates.md":"ce55e407bd0668d3bf1ed5d9a2482782db1ca8b671431bd202e735b61c18a278","references/upload.md":"b2eb53a4d97f7922d8698bc12bdf01ed95c19131a969ed8577cb367f1c17e646","references/avatars.md":"b489c9ce43b393d3fb2197740115d2616667ce6a38be94033ccbb33e8e141349","references/badges.md":"dabd91a5e0ff49e92c222b255561f36f4cf14890c3d61203a808a60869fa139f","references/charts.md":"cd58707037630bbe97dc78c7d6baf2ca18ed029a57267a6bfd54bcefe4122eb8","references/tables.md":"a535d7198ba38be9bb5d151b6854c9ed35b9f07d783c05c7bd71942d8d52586e","references/tailwind.md":"26fe47b92c3c8ea9584a5cb7d4e69139f9d59d99b1a2a96fdeb02c1d57a29a07","references/exports.md":"33e7ea58b9e17efdbc4f66396710dcd2a0725e7a37911555d09f8c0ba72e6f2f","scripts/context.mjs":"34537d447eb45286368304eb48dc2236c2f51f095fe65ba94d21cc27b4b7845d","references/floating-label.css":"155c3f25ee84368d119927935fdca80c4f056f9ba552049b69e2a5f4fd83e1b6","references/counter.css":"ddea9053709abf06b977d215875d334398816d874a8508a5deed8b4a6ceb9167","scripts/counter.mjs":"402dc5140de44ed41b158f3dccfbda88b4030c4608984341ebea2a338f532676","scripts/required.mjs":"c302540c5886a7564cc45f4ae33545af32512ea8e2cb26a3790d30557f0c5450","scripts/check-tokens.mjs":"fc1e3d410b96b578acadd0469f73b6269ee386372f6236631aa7afd367974762","scripts/loading.mjs":"fd4036c7e67b274e1329e9dff27071e067308578fcada6dce11433794b7d66bd","scripts/toasts.mjs":"a68bcf7e8b6ffd6882967f9ebe08b4c191daea4960cfff8e09d43c11a459d7ed","scripts/contrast.mjs":"bf57e98ff791f1250fc1456f87ab3fd374a4e2463fcbda940b2e65dc0f6e8467","scripts/theme.js":"1f2dbcd25fafd824499b6dedc5f526478d14b6d377fc74c130a84e4c10f1ec28","scripts/search.mjs":"d6adf4262f0e77145b1f60fe0cbe71952c43017f0e94a68b9da66ac4891cc7e4","scripts/selection.mjs":"bbf536b68fb186f57eaadb2ef90068742e91f5e69316938b7e3057ab525dd304","references/choices.css":"9d5cde46c79f6fc4b9e630fec3ec1703068580568a1f16f634d20b4ec7570ac8","references/switch.css":"c5b9ffc13b9d7582e4bc04538204339e1a5c8ee92af3f74333a33d0960191ab7","scripts/switch.mjs":"c3e458477e934d45539648037ae03a9b0b51c0c4316d20edf834249ae2dc0a72","references/chips.css":"2e594089acbdd72ad4e1ab753a35595061ee207ed1b1034eb84735089117415f","scripts/dates.mjs":"87dc58ee447b7efcdf029e6a8aca38473f4058a5b67503da83c495731d160652","scripts/times.mjs":"b7b1cb466b8661655661e8a3314ea79a92f79aa4a0962243edf2a5b4f2ae2d65","references/upload.css":"a026a9fc10607d0cff64e63f7aa66aa538d1186e8315e0c168232ce286fe3912","scripts/upload.mjs":"c0689a638758deff88ccf2e763fc394d10378132de5527028fbe1582a7fbac5b","scripts/avatar.mjs":"e88254a6a538cdffb549733f4bf7e82c9086110c346f4d1ed2dfda2a9c75f751","references/badges.css":"7d0605b81b6e75c5e09fcd50dbe178222353b33069a7cafcf12026b8a79d423b","scripts/badge-count.mjs":"2ee1126f22598b940c01e511efc9d462cef028736c0e84f6e40c55dd58cd5d40","references/tooltip.css":"940d6e08bdecf0ae169ccb0b62e55ffd6dfd47574699794e5dadf713b17b7d20","scripts/tooltip.mjs":"355b00e58c2208c6b730a12437290e787b7ee79c67f4de9fe92c74070babc0a6","references/popover.css":"9aa0b13357e00f08377dadc7037e9088d2d24020952125953a6577dd22b7ad79","scripts/popover.mjs":"0a83ea86d531dec6dee6d15f88b15d58cc21d82d7f51348ec0e2e1c72c324450","references/dropdown.css":"242387533b5bb942f6e91ad0779a96d825536217a86c03a5a6b71ac6d90d5279","scripts/context-menu.mjs":"f42fde0f24b164f5fd7d551965f7e8b23576366a35032a4c2d3d0829b5e578a6","references/menubar.css":"24c1ce3690f7f44b6d8382b9ed33d8e851bbfc621fc407680ac515d67bbdbdc6","scripts/menubar.mjs":"98609d1baf9f835203de72de3fec880d2d5850d8334075163bcb319f629a2eed","references/toolbar.css":"ba0800c8452fa8cd9f3ecb5a7ec136616fb6c6f4ec3e66369d7d0b352992308b","references/toggle.css":"f7c78ac2abd12ab355a817a30e7383a66c97c23b18e72dc5656eb6e38049b04e","scripts/toggle.mjs":"21448990c0e0f7b69dd9fc9f130ab57bbab252ce05c5037dbdf7312bdaa4b418","scripts/chart-line.mjs":"3414f8ccb42db519c634e49624b2f795cb0cd2cef1752088a7d6a0c2b674a4b9","scripts/chart-bar.mjs":"07459bbe67b6af5ff0e510a63625047fc0345bd07009f69e0dca81be5794acba","scripts/chart-doughnut.mjs":"5471024641bbd9aa471f290804c0b28257ab3eb6252aeeddeb20d78b24b6380a","references/chart-editorial.css":"7371e0fff8663a2f703ef39b5221ad272b6dab7344277768c3fadc9c3a81c7d1","references/table.css":"47053ba08aeb7e21cc0bf070a2e9f88abc7b64bf76f7cfdde075f25bd065947e","scripts/table-responsive.mjs":"b53a231d13e12563998025ab10926ee13577c4ddd8c328da2d09283b1279194c","scripts/table-sort.mjs":"63dababb5500ce6b1adffa2cd5eddb1d79f06edc107f44290b135bc67b11433e","scripts/table-filters.mjs":"45c10087d225279f4823b822d83435186625511d8ad77745309e6faf833c74c7","scripts/table-pagination.mjs":"b0e01e05c354df0ed3213b87bebdb38d9ca3716e514833915e5de2393b8ae205","scripts/table-selection.mjs":"6b9f77d172e041d5bf9363ad17061125571af1c547fe5ffcfe83e93a0aaff70a","references/tailwind.css":"3b63803d3c0fd08ca615b7f0e74941bd4d809394559aff4b5f7f7322672b7cd0","scripts/table-export.mjs":"0bf498c1526f94f7fa888eda37e46faeb705dcdb0df3328cedd700e12414eafe","scripts/journey.mjs":"b203384ef726322f935123bb9dbb73dd540fca8fe15bfdc01d14e64eb6852062","scripts/project-tools.mjs":"1adf20343d85034ffc953b623e898e37d055f51c967d12f31528f5ace7eb52f5","scripts/create.mjs":"300133346e0efd9839e6077151ad3c462f4f163b69991926ca4fdd8e22980c80","scripts/styles.mjs":"38adc9f62eefb711577afdf12c7e0f60cdaf305394cbaa3ec23a71f5a16e683a","scripts/studio.mjs":"ec06a1723ed0b5fcf8e151a2e5734878fc0c1ce2b96412e727a9fb3054339997","scripts/visual.mjs":"9a2eebcb8f1b033621cb6cc2abb507e43c614a5169d3efc2793c0fe410dcb9c4","scripts/workbench.mjs":"e2d9705ddf5583a23029ca46c39de18f1d0b675a2c769c7a1e8a80d024a28a8e","scripts/guard.mjs":"052d162ceeb6213b60d40910929918487e5a0bfe9947c67c3e5c53587a25f300","scripts/ux.mjs":"a358573bc5a47de3b202227491e2a4b9cd2c9f39642a168bf95ecf18b6d366b6","scripts/performance.mjs":"390da50d031f3d37552c9f87868635146d00996f275980da641b2ff14a2b1fce","scripts/content.mjs":"1edc48c0748640d1b44ea46107c741062173e364a9b2bf8e5b604bd47c8eed6a","scripts/gogh.mjs":"3f09f7fffedb969a5306bfc27942fed32c3f7b5218506339b9d070e668ebc8d8","scripts/browser.mjs":"3ae78801fb75c43ee8242be8b0ea33d847a4596b66f1343ca0854848a5598d3b","scripts/extract.mjs":"aad5c343d751d6658c7e335594301dbfec000de9c1293072e7e33236834f1018","scripts/reference-browser.mjs":"23cc082fb10dc37f305d74d2ebff9e889be222ab91fddf806a1efe3bffe6e4a3","assets/fonts/LICENSE":"e07fd1167c2aaaa6fb965dd66e1e73b13c9c95b76b2d648b6e938780f30b37af","assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2":"153fc85b70298beeb1d61a5f723331649e7f23bb77302a66e61cb3e2fbdb5e79","assets/fonts/plus-jakarta-sans-latin-wght-italic.woff2":"bb113d8f5be89636a9a31ffa0966762126546b98be171d6fa81115abb2cd5352","assets/fonts/normal.css":"43b6040869021ecb8fd30b6bd2cb5fd2a4df936ea799c86eda49dce69768ae88","assets/fonts/italic.css":"1683b99f23606e20a54bfe2869ebb2258c0c32487ed60ab05d8ae5ea7bd8e9fa","references/typography.json":"4c1e901ad152cefa3e50a47dbdd2628bba6b6554494c4a2952f25d52de4e7a79","references/typography.css":"a223dcd13d95a8daa2dc7d5b7d0d750961865412e0de039906b412a92b05ef7b","references/spacing.json":"936c64780bea2e5774c5a242ac0303a74b841593ec9b8c6ebceeefc8d19624c6","references/spacing.css":"097b2b6b7046e25bbf7228906c8a1b4616468e574e88c26b2c68ffc0bc74e455","references/density.json":"0d228f877dde4a0ffbdfa0d954bed8eb0f92af9aad3a88dd6b49cfd7ed2aa048","references/density.css":"c52c1fb2fc2ef7a97fae1f70618f8a493c71521ed77648d88bb52d644a9deb60","references/interactions.css.template":"2748996e863dcfab15a8176c65717497be1b27f9b4b8b510ec4826bce49a7591","references/controls.json":"8d27ed96e203149cc40d5e1eec254e678ff675700f9e9e9e1b497308aa29461a","references/controls.css":"7600951239f390d5b1df091b03b5eea4859899c9828d4894ad7194d71bd5560c","references/motion.json":"1cbd2301a066961e05e7fb7db0f9983fa25acc0a589799919c158eecdf194a55","references/motion.css":"40e2f8165f148fdb5dc088be1754a3be8e98bc883ef0cf5b7095f303fe4a9f37","references/surfaces.json":"fdb18ddc1b2ce7eeaa7af648516183bfc00ea12d8e9318a732f1178e6869a624","references/surfaces.css":"3d2239cf29dfe48dff55fb83b61108ee4caa5ae287e817ae7a96b755b91884df","references/navigation.json":"46afeb251c32ba6b262056eab320b2c349df3b94cd5bf98fe3d302fc7874880a","references/navigation.css":"2ee9bf56de784dd05cd08b95e5f3755e651c05837b03ca7c4929c1a6a1e50e5d","references/neutral.json":"5d6f02bdfa13e557e3791d2d91f73f67f05737b9dae67bbd51307e2a4ca71eb1","references/neutral.css":"60819ac33dffc10e87bafb729952d31d17d2a9f22dbb089f82b6b68b6c86bec5","references/primary.json":"f84e6e9b1dab0f711a3156e7b266b9861251885ddefae35ed88ed7169e8a9e19","references/primary.css":"0bab24d6308d48d817de4a74198637d18f837984c752021fba163b0fb548d661","references/borders.json":"a7cc77a51837ff83585ff5f68516c6b170ccc51f73a1a9bc41d2d82c72a16631","references/borders.css":"f289da34ddc4af57ac24b0add4e14dd6fd4edd969fe9dc162c76dd5520af9878","references/radius.json":"9ea48a9d91f5a8a09cf80c213fc7ad961f4aea7fde0e39ae4d7d9aff3c72e2e9","references/radius.css":"2b8911e599caccba916a891d2f0458cd8f7cd247bda550080cd01d9c0cbfae57","references/shadows.json":"cf4188cfd30ea60e1cc178301b5a3cd7a813c74aeda5c3e56a21a497483dcf9b","references/shadows.css":"d59635c1d708bc8e41cade04d2cb4c0273f61fc56ebce1177595e09b6e58dda4","references/avatars.json":"e44289998e2cc63960edd334e17c955b53c1f13985e93f39625d3987bf3812b7","references/avatars.css":"be5e650fd63d86d358b05053fcf4ee51060b26c7a7ee7f2843d69e7b0c47740e","references/semantic-colors.json":"52d0828c813e596f769a5f0bb367da4ff261e24d5dfd69ddc989cb78ccce029c","references/semantic-colors.css":"f3a0a41a976b58b9e25c633fea416c074971010a99e71584d39988eae69de880","references/surface-colors.json":"c60c0997febee2b96c83b1b0ca52e5fe3995546661cc5ffb39fe2182183716e8","references/surface-colors.css":"7244e548beb752d417fb7e728d8e40752781e1f73bbc0ac35ca1a3e2a5ac3880","references/text-colors.json":"66b55d94330d43d89369b064b2a7687f0b7eab4056e249154bd71644b8489cb5","references/text-colors.css":"035fc63c81dd91e10190ccbb56740685f1509bd0a6bee9d672eca8cb64489246","scripts/engine.mjs":"d2a7f86b58ec8ca3fd2188c3dbe09d7baff35274be4f7ffcf62a8704df38a88b","scripts/catalog.mjs":"d893f6af55da4cd7214bc49cad642c666e6f526cca725d8b09711aa31a59cbd2"}}
const previous={
  "SKILL.md": [
    "4e5fed493c6d609f188efb191ad6543fbb84948d76146bf3d6c6b5cfdff42fc8",
    "6f903d8345d0d3cd73ee747dac579b02758829fb481cb179afce5dc4f08804b7"
  ],
  "references/project.md": [
    "4836a9d667ba59d0c7e82813eee8f0c0909d937c8cfadf189cdd1bc3de75866a"
  ],
  "references/accessibility.md": [
    "41142c5f0f5b1fbfd834eb93f9431cf857e5fd1042e17b7fa42a09e1d40a61e9"
  ],
  "references/migration.md": [
    "f8cea0317f96de9c3ca821b25fc13e5cd2f3af990de9670073190ce45b9d34e2"
  ],
  "references/preferences.md": [
    "ed7b4c5c958fac13be5583e5e5380c16c06e7b639516c2aa03b0948980a44dbf"
  ],
  "references/profiles.md": [
    "651923bca7e8bc0954d022c66bf92cf4824cfd21721463d25917ef7b891e7f08"
  ],
  "references/controls.md": [
    "bda1ad66e130349a8e5211cabc15781e4ea91ea5f993be8ed00831b06ccf9fbe"
  ],
  "references/restrictions.md": [
    "103cb2733b0caf263096d6ccb252bdd19ad2f9e04f4dfb72e7bf1f521ba5fc10"
  ],
  "references/visual-references.md": [
    "229161e84bc609e0f01e8310fa8c0daa2db8edbf9e419f6f8a146a408fc10e79"
  ],
  "references/inventory.md": [
    "2328fc0b5f47e8018bddf199d5c461450eb58557388fff8d7aac7c8dad780f04"
  ],
  "references/tokens.md": [
    "a0c47c09b3aa63c887071813a32c3894c076a0ed8f31e80c56c62761f144b290"
  ],
  "references/review.md": [
    "5c5ce4fa8cf937908b1fc2609c2ba1320e4506fa4f121428c9f5a45ca5d01f2d"
  ],
  "references/motion.md": [
    "ef134027756655aefeb4e7431987895c06f3c3db619c62f74b7da936c258f76d"
  ],
  "references/loading.md": [
    "6959adfd33ada1fc6508947c530c38015050afd974d34335147f752f3515b663"
  ],
  "references/empty-states.md": [
    "a8a0e546478d809d546b66812bcea44ddf421a40c1303fca7891a93485f89579"
  ],
  "references/errors.md": [
    "3282d8ab7d57e7a9cb581f994d0c041b511df4b74595a266dd1a0bb10a8bf3be"
  ],
  "references/notifications.md": [
    "4d9e58dc93e0c322c094211358bfbea4160e1253b6f3ac6cc024c564da2e0fd4"
  ],
  "references/confirmations.md": [
    "d92d9a31c5355825a66daf76e8ddb98f3b1f8d990460fd2940ad5f9ee4643f56"
  ],
  "references/surfaces.md": [
    "ebe1a16bc2e673ec2f3e1186684b38651a254f7dcc5290748fe768ce03bae26e"
  ],
  "references/navigation.md": [
    "42f774290ba7f7d7652cabef17f3a57fd05a79139f7aded50c94bb7becf926a5"
  ],
  "references/themes.md": [
    "e5581310ebe7d4ea5b52c2a039879d0da7b828cd6043ed719044d6ac27ea62e5"
  ],
  "references/borders.md": [
    "e9040eb2253dec3dead429a365f498540705d945dc7ba26ca5eb5bc7451cea09"
  ],
  "references/radii.md": [
    "22c81568e48fa00ccb4714cdf0d382a8407250f9e804e5cb3c7b05012af64fb4"
  ],
  "references/shadows.md": [
    "0bc3242fe7eb73c5d3ec6af8b06c52bb0a3e0bf208f57408dcecf71accb2de55"
  ],
  "references/icons.md": [
    "5c1c7a2d186f8dfa093dacef4bf643ee0155d81da01b851901b6ec4340dddf21"
  ],
  "references/dates.md": [
    "ce55e407bd0668d3bf1ed5d9a2482782db1ca8b671431bd202e735b61c18a278"
  ],
  "references/upload.md": [
    "b2eb53a4d97f7922d8698bc12bdf01ed95c19131a969ed8577cb367f1c17e646"
  ],
  "references/avatars.md": [
    "b489c9ce43b393d3fb2197740115d2616667ce6a38be94033ccbb33e8e141349"
  ],
  "references/badges.md": [
    "dabd91a5e0ff49e92c222b255561f36f4cf14890c3d61203a808a60869fa139f"
  ],
  "references/charts.md": [
    "cd58707037630bbe97dc78c7d6baf2ca18ed029a57267a6bfd54bcefe4122eb8"
  ],
  "references/tables.md": [
    "a535d7198ba38be9bb5d151b6854c9ed35b9f07d783c05c7bd71942d8d52586e"
  ],
  "references/tailwind.md": [
    "26fe47b92c3c8ea9584a5cb7d4e69139f9d59d99b1a2a96fdeb02c1d57a29a07"
  ],
  "references/exports.md": [
    "33e7ea58b9e17efdbc4f66396710dcd2a0725e7a37911555d09f8c0ba72e6f2f"
  ],
  "scripts/context.mjs": [
    "34537d447eb45286368304eb48dc2236c2f51f095fe65ba94d21cc27b4b7845d"
  ],
  "references/floating-label.css": [
    "155c3f25ee84368d119927935fdca80c4f056f9ba552049b69e2a5f4fd83e1b6"
  ],
  "references/counter.css": [
    "ddea9053709abf06b977d215875d334398816d874a8508a5deed8b4a6ceb9167"
  ],
  "scripts/counter.mjs": [
    "402dc5140de44ed41b158f3dccfbda88b4030c4608984341ebea2a338f532676"
  ],
  "scripts/required.mjs": [
    "c302540c5886a7564cc45f4ae33545af32512ea8e2cb26a3790d30557f0c5450"
  ],
  "scripts/check-tokens.mjs": [
    "fc1e3d410b96b578acadd0469f73b6269ee386372f6236631aa7afd367974762"
  ],
  "scripts/loading.mjs": [
    "fd4036c7e67b274e1329e9dff27071e067308578fcada6dce11433794b7d66bd"
  ],
  "scripts/toasts.mjs": [
    "a68bcf7e8b6ffd6882967f9ebe08b4c191daea4960cfff8e09d43c11a459d7ed"
  ],
  "scripts/contrast.mjs": [
    "bf57e98ff791f1250fc1456f87ab3fd374a4e2463fcbda940b2e65dc0f6e8467"
  ],
  "scripts/theme.js": [
    "1f2dbcd25fafd824499b6dedc5f526478d14b6d377fc74c130a84e4c10f1ec28"
  ],
  "scripts/search.mjs": [
    "d6adf4262f0e77145b1f60fe0cbe71952c43017f0e94a68b9da66ac4891cc7e4"
  ],
  "scripts/selection.mjs": [
    "bbf536b68fb186f57eaadb2ef90068742e91f5e69316938b7e3057ab525dd304"
  ],
  "references/choices.css": [
    "9d5cde46c79f6fc4b9e630fec3ec1703068580568a1f16f634d20b4ec7570ac8"
  ],
  "references/switch.css": [
    "c5b9ffc13b9d7582e4bc04538204339e1a5c8ee92af3f74333a33d0960191ab7"
  ],
  "scripts/switch.mjs": [
    "c3e458477e934d45539648037ae03a9b0b51c0c4316d20edf834249ae2dc0a72"
  ],
  "references/chips.css": [
    "2e594089acbdd72ad4e1ab753a35595061ee207ed1b1034eb84735089117415f"
  ],
  "scripts/dates.mjs": [
    "87dc58ee447b7efcdf029e6a8aca38473f4058a5b67503da83c495731d160652"
  ],
  "scripts/times.mjs": [
    "b7b1cb466b8661655661e8a3314ea79a92f79aa4a0962243edf2a5b4f2ae2d65"
  ],
  "references/upload.css": [
    "a026a9fc10607d0cff64e63f7aa66aa538d1186e8315e0c168232ce286fe3912"
  ],
  "scripts/upload.mjs": [
    "c0689a638758deff88ccf2e763fc394d10378132de5527028fbe1582a7fbac5b"
  ],
  "scripts/avatar.mjs": [
    "7951e11d5092719ea88fb87f897dc1f2b6215aae4472c5e0d0f83d98eba97a1a",
    "e88254a6a538cdffb549733f4bf7e82c9086110c346f4d1ed2dfda2a9c75f751"
  ],
  "references/badges.css": [
    "7d0605b81b6e75c5e09fcd50dbe178222353b33069a7cafcf12026b8a79d423b"
  ],
  "scripts/badge-count.mjs": [
    "2ee1126f22598b940c01e511efc9d462cef028736c0e84f6e40c55dd58cd5d40"
  ],
  "references/tooltip.css": [
    "940d6e08bdecf0ae169ccb0b62e55ffd6dfd47574699794e5dadf713b17b7d20"
  ],
  "scripts/tooltip.mjs": [
    "355b00e58c2208c6b730a12437290e787b7ee79c67f4de9fe92c74070babc0a6"
  ],
  "references/popover.css": [
    "9aa0b13357e00f08377dadc7037e9088d2d24020952125953a6577dd22b7ad79"
  ],
  "scripts/popover.mjs": [
    "0a83ea86d531dec6dee6d15f88b15d58cc21d82d7f51348ec0e2e1c72c324450"
  ],
  "references/dropdown.css": [
    "242387533b5bb942f6e91ad0779a96d825536217a86c03a5a6b71ac6d90d5279"
  ],
  "scripts/context-menu.mjs": [
    "f42fde0f24b164f5fd7d551965f7e8b23576366a35032a4c2d3d0829b5e578a6"
  ],
  "references/menubar.css": [
    "24c1ce3690f7f44b6d8382b9ed33d8e851bbfc621fc407680ac515d67bbdbdc6"
  ],
  "scripts/menubar.mjs": [
    "98609d1baf9f835203de72de3fec880d2d5850d8334075163bcb319f629a2eed"
  ],
  "references/toolbar.css": [
    "ba0800c8452fa8cd9f3ecb5a7ec136616fb6c6f4ec3e66369d7d0b352992308b"
  ],
  "references/toggle.css": [
    "f7c78ac2abd12ab355a817a30e7383a66c97c23b18e72dc5656eb6e38049b04e"
  ],
  "scripts/toggle.mjs": [
    "21448990c0e0f7b69dd9fc9f130ab57bbab252ce05c5037dbdf7312bdaa4b418"
  ],
  "scripts/chart-line.mjs": [
    "3414f8ccb42db519c634e49624b2f795cb0cd2cef1752088a7d6a0c2b674a4b9"
  ],
  "scripts/chart-bar.mjs": [
    "07459bbe67b6af5ff0e510a63625047fc0345bd07009f69e0dca81be5794acba"
  ],
  "scripts/chart-doughnut.mjs": [
    "5471024641bbd9aa471f290804c0b28257ab3eb6252aeeddeb20d78b24b6380a"
  ],
  "references/chart-editorial.css": [
    "7371e0fff8663a2f703ef39b5221ad272b6dab7344277768c3fadc9c3a81c7d1"
  ],
  "references/table.css": [
    "47053ba08aeb7e21cc0bf070a2e9f88abc7b64bf76f7cfdde075f25bd065947e"
  ],
  "scripts/table-responsive.mjs": [
    "b53a231d13e12563998025ab10926ee13577c4ddd8c328da2d09283b1279194c"
  ],
  "scripts/table-sort.mjs": [
    "63dababb5500ce6b1adffa2cd5eddb1d79f06edc107f44290b135bc67b11433e"
  ],
  "scripts/table-filters.mjs": [
    "45c10087d225279f4823b822d83435186625511d8ad77745309e6faf833c74c7"
  ],
  "scripts/table-pagination.mjs": [
    "b0e01e05c354df0ed3213b87bebdb38d9ca3716e514833915e5de2393b8ae205"
  ],
  "scripts/table-selection.mjs": [
    "6b9f77d172e041d5bf9363ad17061125571af1c547fe5ffcfe83e93a0aaff70a"
  ],
  "references/tailwind.css": [
    "3b63803d3c0fd08ca615b7f0e74941bd4d809394559aff4b5f7f7322672b7cd0"
  ],
  "scripts/table-export.mjs": [
    "0bf498c1526f94f7fa888eda37e46faeb705dcdb0df3328cedd700e12414eafe"
  ],
  "scripts/studio.mjs": [
    "8dca6a899a0db9a9ab31c875bfc5ff93ebf32530ffdecbf321b0619c7711fee8",
    "ec06a1723ed0b5fcf8e151a2e5734878fc0c1ce2b96412e727a9fb3054339997"
  ],
  "scripts/visual.mjs": [
    "163eb600e22e9e595fc1a50d19ee26d843f296c310600d324b6b11a5d816e1a3",
    "2cf750ffb357c1dfbeb874f240b8564eb3ae673872edb706f0c9e2637d969d01",
    "9a2eebcb8f1b033621cb6cc2abb507e43c614a5169d3efc2793c0fe410dcb9c4"
  ],
  "scripts/workbench.mjs": [
    "8848a61f5a57e01691a0b6dfe0fef78e63766ad92bbe6b9909e5183dad873dbf",
    "e2d9705ddf5583a23029ca46c39de18f1d0b675a2c769c7a1e8a80d024a28a8e"
  ],
  "scripts/guard.mjs": [
    "052d162ceeb6213b60d40910929918487e5a0bfe9947c67c3e5c53587a25f300"
  ],
  "scripts/ux.mjs": [
    "a358573bc5a47de3b202227491e2a4b9cd2c9f39642a168bf95ecf18b6d366b6"
  ],
  "scripts/performance.mjs": [
    "390da50d031f3d37552c9f87868635146d00996f275980da641b2ff14a2b1fce"
  ],
  "scripts/content.mjs": [
    "1edc48c0748640d1b44ea46107c741062173e364a9b2bf8e5b604bd47c8eed6a"
  ],
  "scripts/gogh.mjs": [
    "3f09f7fffedb969a5306bfc27942fed32c3f7b5218506339b9d070e668ebc8d8",
    "af594f7df26c216e1fe35e00dd5bf208c9c98482bcaf0044fc36ba123f56ec2e"
  ],
  "scripts/browser.mjs": [
    "3ae78801fb75c43ee8242be8b0ea33d847a4596b66f1343ca0854848a5598d3b"
  ],
  "scripts/extract.mjs": [
    "aad5c343d751d6658c7e335594301dbfec000de9c1293072e7e33236834f1018"
  ],
  "scripts/reference-browser.mjs": [
    "23cc082fb10dc37f305d74d2ebff9e889be222ab91fddf806a1efe3bffe6e4a3"
  ],
  "assets/fonts/LICENSE": [
    "e07fd1167c2aaaa6fb965dd66e1e73b13c9c95b76b2d648b6e938780f30b37af"
  ],
  "assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2": [
    "153fc85b70298beeb1d61a5f723331649e7f23bb77302a66e61cb3e2fbdb5e79"
  ],
  "assets/fonts/plus-jakarta-sans-latin-wght-italic.woff2": [
    "bb113d8f5be89636a9a31ffa0966762126546b98be171d6fa81115abb2cd5352"
  ],
  "assets/fonts/normal.css": [
    "43b6040869021ecb8fd30b6bd2cb5fd2a4df936ea799c86eda49dce69768ae88"
  ],
  "assets/fonts/italic.css": [
    "1683b99f23606e20a54bfe2869ebb2258c0c32487ed60ab05d8ae5ea7bd8e9fa"
  ],
  "references/typography.json": [
    "4c1e901ad152cefa3e50a47dbdd2628bba6b6554494c4a2952f25d52de4e7a79"
  ],
  "references/typography.css": [
    "a223dcd13d95a8daa2dc7d5b7d0d750961865412e0de039906b412a92b05ef7b"
  ],
  "references/spacing.json": [
    "936c64780bea2e5774c5a242ac0303a74b841593ec9b8c6ebceeefc8d19624c6"
  ],
  "references/spacing.css": [
    "097b2b6b7046e25bbf7228906c8a1b4616468e574e88c26b2c68ffc0bc74e455"
  ],
  "references/density.json": [
    "0d228f877dde4a0ffbdfa0d954bed8eb0f92af9aad3a88dd6b49cfd7ed2aa048"
  ],
  "references/density.css": [
    "c52c1fb2fc2ef7a97fae1f70618f8a493c71521ed77648d88bb52d644a9deb60"
  ],
  "references/interactions.css.template": [
    "2748996e863dcfab15a8176c65717497be1b27f9b4b8b510ec4826bce49a7591"
  ],
  "references/controls.json": [
    "8d27ed96e203149cc40d5e1eec254e678ff675700f9e9e9e1b497308aa29461a"
  ],
  "references/controls.css": [
    "7600951239f390d5b1df091b03b5eea4859899c9828d4894ad7194d71bd5560c"
  ],
  "references/motion.json": [
    "1cbd2301a066961e05e7fb7db0f9983fa25acc0a589799919c158eecdf194a55"
  ],
  "references/motion.css": [
    "40e2f8165f148fdb5dc088be1754a3be8e98bc883ef0cf5b7095f303fe4a9f37"
  ],
  "references/surfaces.json": [
    "fdb18ddc1b2ce7eeaa7af648516183bfc00ea12d8e9318a732f1178e6869a624"
  ],
  "references/surfaces.css": [
    "3d2239cf29dfe48dff55fb83b61108ee4caa5ae287e817ae7a96b755b91884df"
  ],
  "references/navigation.json": [
    "46afeb251c32ba6b262056eab320b2c349df3b94cd5bf98fe3d302fc7874880a"
  ],
  "references/navigation.css": [
    "2ee9bf56de784dd05cd08b95e5f3755e651c05837b03ca7c4929c1a6a1e50e5d"
  ],
  "references/neutral.json": [
    "5d6f02bdfa13e557e3791d2d91f73f67f05737b9dae67bbd51307e2a4ca71eb1"
  ],
  "references/neutral.css": [
    "60819ac33dffc10e87bafb729952d31d17d2a9f22dbb089f82b6b68b6c86bec5"
  ],
  "references/primary.json": [
    "f84e6e9b1dab0f711a3156e7b266b9861251885ddefae35ed88ed7169e8a9e19"
  ],
  "references/primary.css": [
    "0bab24d6308d48d817de4a74198637d18f837984c752021fba163b0fb548d661"
  ],
  "references/borders.json": [
    "a7cc77a51837ff83585ff5f68516c6b170ccc51f73a1a9bc41d2d82c72a16631"
  ],
  "references/borders.css": [
    "f289da34ddc4af57ac24b0add4e14dd6fd4edd969fe9dc162c76dd5520af9878"
  ],
  "references/radius.json": [
    "9ea48a9d91f5a8a09cf80c213fc7ad961f4aea7fde0e39ae4d7d9aff3c72e2e9"
  ],
  "references/radius.css": [
    "2b8911e599caccba916a891d2f0458cd8f7cd247bda550080cd01d9c0cbfae57"
  ],
  "references/shadows.json": [
    "cf4188cfd30ea60e1cc178301b5a3cd7a813c74aeda5c3e56a21a497483dcf9b"
  ],
  "references/shadows.css": [
    "d59635c1d708bc8e41cade04d2cb4c0273f61fc56ebce1177595e09b6e58dda4"
  ],
  "references/avatars.json": [
    "e44289998e2cc63960edd334e17c955b53c1f13985e93f39625d3987bf3812b7"
  ],
  "references/avatars.css": [
    "be5e650fd63d86d358b05053fcf4ee51060b26c7a7ee7f2843d69e7b0c47740e"
  ],
  "references/semantic-colors.json": [
    "52d0828c813e596f769a5f0bb367da4ff261e24d5dfd69ddc989cb78ccce029c"
  ],
  "references/semantic-colors.css": [
    "f3a0a41a976b58b9e25c633fea416c074971010a99e71584d39988eae69de880"
  ],
  "references/surface-colors.json": [
    "c60c0997febee2b96c83b1b0ca52e5fe3995546661cc5ffb39fe2182183716e8"
  ],
  "references/surface-colors.css": [
    "7244e548beb752d417fb7e728d8e40752781e1f73bbc0ac35ca1a3e2a5ac3880"
  ],
  "references/text-colors.json": [
    "66b55d94330d43d89369b064b2a7687f0b7eab4056e249154bd71644b8489cb5"
  ],
  "references/text-colors.css": [
    "035fc63c81dd91e10190ccbb56740685f1509bd0a6bee9d672eca8cb64489246"
  ],
  "scripts/engine.mjs": [
    "c6b41cb5a500bfe4462a15fec14ee39b990b71120bc911d37f153f0870c00f7c",
    "d2a7f86b58ec8ca3fd2188c3dbe09d7baff35274be4f7ffcf62a8704df38a88b"
  ],
  "scripts/catalog.mjs": [
    "d7d7cabfe1568cfaae26ee2461ea7b5639262950f03fa8f30a812e4d14fa2d14",
    "d893f6af55da4cd7214bc49cad642c666e6f526cca725d8b09711aa31a59cbd2"
  ],
  "scripts/journey.mjs": [
    "b203384ef726322f935123bb9dbb73dd540fca8fe15bfdc01d14e64eb6852062"
  ],
  "scripts/project-tools.mjs": [
    "839ffe27f8c7fa37437f0aa5f91f7856518377b94b315c064b0d2b1e15bac33f"
  ],
  "scripts/create.mjs": [
    "300133346e0efd9839e6077151ad3c462f4f163b69991926ca4fdd8e22980c80"
  ],
  "scripts/styles.mjs": [
    "38adc9f62eefb711577afdf12c7e0f60cdaf305394cbaa3ec23a71f5a16e683a"
  ]
}
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const controlled=(name,base=local)=>{
  const parts=name.split('/')
  let dir=base
  for(const part of parts.slice(0,-1)){
    dir=join(dir,part)
    if(!inspect(dir,true))return null
  }
  const file=join(base,name)
  return inspect(file)?readFileSync(file):null
}
function migrate(){
  if(agents.length!==1||!inspect(local,true))throw Error('Select one maintenance command on an installed project.')
  const mode=agents[0],backup=join(root,'.gogh-backup-'+release.version)
  const names=Object.keys(release.files)
  const addedInV3=['create','journey','project-tools','styles'].map(n=>'scripts/'+n+'.mjs')
  const current=new Map(names.map(name=>[name,controlled(name)]))
  const currentHash=name=>current.get(name)&&digest(current.get(name))
  const different=names.filter(name=>currentHash(name)!==release.files[name])
  if(mode==='--check'){
    console.log('Target version',release.version,'| Differences',different.length)
    for(const name of different)console.log(previous[name]?.includes(currentHash(name))?'Previous release':currentHash(name)?'Modified':'Missing',name)
    process.exitCode=different.length?1:0
    return
  }
  if(mode==='--rollback'){
    if(different.length||!inspect(backup,true))throw Error('Rollback needs the unchanged installed release and its backup.')
    const list=JSON.parse(controlled('backup.json',backup))
    if(!Array.isArray(list)||!list.length||new Set(list).size!==list.length)throw Error('Unexpected backup.')
    const restore=list.map(name=>{
      if(!names.includes(name))throw Error('Invalid backup file.')
      const data=controlled(name,backup)
      if(data?!previous[name]?.includes(digest(data)):!addedInV3.includes(name))throw Error('Invalid backup hash.')
      return [name,data]
    })
    const moved=join(backup,'new-files')
    mkdirSync(moved)
    for(const [name,data] of restore){
      if(data)writeFileSync(join(local,name),data)
      else renameSync(join(local,name),join(moved,name.replaceAll('/','-')))
    }
    console.log('Previous release restored. Retain or archive the project backup.')
    return
  }
  const legacy=addedInV3.every(name=>!current.has(name)||!current.get(name))
  for(const name of names)if(!(legacy&&addedInV3.includes(name))&&previous[name]&&!previous[name].includes(currentHash(name))&&currentHash(name)!==release.files[name]||
    !previous[name]&&currentHash(name)&&currentHash(name)!==release.files[name])throw Error('Preserved unknown, missing or customized file: '+name)
  if(!different.length)return console.log('Already current.')
  if(inspect(backup,true))throw Error('Archive the existing backup before updating.')
  mkdirSync(backup)
  for(const name of different)if(current.get(name)){
    const path=join(backup,name)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,current.get(name),{flag:'wx'})
  }
  writeFileSync(join(backup,'backup.json'),JSON.stringify(different),{flag:'wx'})
  for(const name of different){
    const path=join(local,name)
    if(!current.get(name))mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,readFileSync(join(source,name)),{flag:current.get(name)?'w':'wx'})
  }
  console.log('Updated to',release.version,'| Backup',backup)
}
if(release){
  for(const [name,hash] of Object.entries(release.files)){
    const data=controlled(name,source)
    if(!data||digest(data)!==hash)throw Error('Distribution integrity check failed: '+name)
  }
  if(agents.some(a=>a.startsWith('--'))){migrate();process.exit(process.exitCode||0)}
}
const marker = '<!-- gogh:local -->'
const block = marker + '\nBefore creating, changing, or reviewing a web interface in this project, read and follow .gogh/SKILL.md at the project root. Ask all Gogh setup questions in US English.\n'
const contents = file => inspect(file) ? readFileSync(file,'utf8') : ''
const changes = new Set()
for (const agent of new Set(agents)) {
  let file = join(root,names.get(agent))
  let before
  if (agent === 'codex') {
    const override = join(root,'AGENTS.override.md')
    const text = contents(override)
    if (text.trim()) {
      file = override
      before = text
    }
  }
  if (agent === 'claude' && !inspect(file)) {
    const nested = join(root,'.claude','CLAUDE.md')
    const shared = join(root,'AGENTS.md')
    if (inspect(join(root,'.claude'),true) && inspect(nested)) file = nested
    else if (agents.includes('codex') || inspect(shared)) file = shared
  }
  if (changes.has(file)) continue
  before ??= contents(file)
  if (before.includes('\0') || before.includes('\uFFFD')) throw Error('Check the encoding of ' + file)
  if (!before.includes(marker)) changes.add(file)
}
const folders = [["",["SKILL.md"]],["references",["project.md","accessibility.md","migration.md","preferences.md","profiles.md","controls.md","restrictions.md","visual-references.md","inventory.md","tokens.md","review.md","motion.md","loading.md","empty-states.md","errors.md","notifications.md","confirmations.md","surfaces.md","navigation.md","themes.md","borders.md","radii.md","shadows.md","icons.md","dates.md","upload.md","avatars.md","badges.md","charts.md","tables.md","tailwind.md","exports.md","floating-label.css","counter.css","choices.css","switch.css","chips.css","upload.css","badges.css","tooltip.css","popover.css","dropdown.css","menubar.css","toolbar.css","toggle.css","chart-editorial.css","table.css","tailwind.css","typography.json","typography.css","spacing.json","spacing.css","density.json","density.css","interactions.css.template","controls.json","controls.css","motion.json","motion.css","surfaces.json","surfaces.css","navigation.json","navigation.css","neutral.json","neutral.css","primary.json","primary.css","borders.json","borders.css","radius.json","radius.css","shadows.json","shadows.css","avatars.json","avatars.css","semantic-colors.json","semantic-colors.css","surface-colors.json","surface-colors.css","text-colors.json","text-colors.css"]],["scripts",["context.mjs","counter.mjs","required.mjs","check-tokens.mjs","loading.mjs","toasts.mjs","contrast.mjs","theme.js","search.mjs","selection.mjs","switch.mjs","dates.mjs","times.mjs","upload.mjs","avatar.mjs","badge-count.mjs","tooltip.mjs","popover.mjs","context-menu.mjs","menubar.mjs","toggle.mjs","chart-line.mjs","chart-bar.mjs","chart-doughnut.mjs","table-responsive.mjs","table-sort.mjs","table-filters.mjs","table-pagination.mjs","table-selection.mjs","table-export.mjs","journey.mjs","project-tools.mjs","create.mjs","styles.mjs","studio.mjs","visual.mjs","workbench.mjs","guard.mjs","ux.mjs","performance.mjs","content.mjs","gogh.mjs","browser.mjs","extract.mjs","reference-browser.mjs","engine.mjs","catalog.mjs"]],["assets",[]],["assets/fonts",["LICENSE","plus-jakarta-sans-latin-wght-normal.woff2","plus-jakarta-sans-latin-wght-italic.woff2","normal.css","italic.css"]]]
if (!folders.length) throw Error('Run node scripts/build.mjs and use dist/install.mjs.')
const missing = parents.filter(dir=>!inspect(dir,true))
const pending = []
for (const [folder,files] of folders) {
  const dir = join(local,folder)
  if (!inspect(dir,true)) missing.push(dir)
  for (const file of files) {
    const data = readFileSync(join(source,folder,file))
    const output = join(dir,file)
    if (!inspect(output)) pending.push([output,data])
    else if (!readFileSync(output).equals(data)) throw Error('Different local file. Review before updating: ' + output)
  }
}
for (const dir of missing) mkdirSync(dir)
for (const [file,data] of pending) writeFileSync(file,data,{flag:'wx'})
for (const file of changes) appendFileSync(file,'\n\n'+block)
console.log(globalMode?'User skill folder:':'Local Gogh folder:',local,'| Files added:',pending.length,'| Instructions added:',changes.size)
console.log(globalMode?'Restart your agent and ask it to use Gogh in the current project.':'Manual activation: Read and follow .gogh/SKILL.md')
