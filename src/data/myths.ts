import type { Myth } from './types';

export const myths: Myth[] = [
  {
    id: 'muoi-phan-tram-nao',
    claim: 'Con người chỉ dùng 10% bộ não, 90% còn lại đang ngủ yên.',
    truth: false,
    explain:
      'Ảnh chụp não cho thấy trong một ngày, gần như mọi vùng não đều hoạt động, kể cả lúc ta ngủ. Tổn thương ở hầu hết các vùng đều để lại hậu quả, điều sẽ không xảy ra nếu 90% bộ não là thừa. Não chỉ chiếm khoảng 2% cân nặng nhưng tiêu tốn khoảng 20% năng lượng của cơ thể.',
    source: 'Beyerstein, 1999',
  },
  {
    id: 'ngu-cung-co-tri-nho',
    claim: 'Ngủ đủ sau khi học giúp bạn nhớ bài tốt hơn.',
    truth: true,
    explain:
      'Trong lúc ngủ, não "phát lại" những gì vừa học và chuyển dần chúng sang kho lưu trữ lâu dài. Nhiều nghiên cứu cho thấy người được ngủ sau khi học nhớ tốt hơn người phải thức. Thức trắng đêm ôn thi vì thế thường lợi bất cập hại.',
    source: 'Rasch & Born, 2013',
  },
  {
    id: 'phong-cach-hoc',
    claim: 'Mỗi người có một "phong cách học" riêng (nhìn, nghe hoặc vận động) và học tốt nhất khi được dạy đúng phong cách đó.',
    truth: false,
    explain:
      'Người ta đúng là có sở thích học khác nhau. Nhưng chưa có bằng chứng thuyết phục rằng dạy khớp với sở thích ấy giúp học tốt hơn. Một bản tổng quan năm 2008 gần như không tìm thấy bằng chứng chặt chẽ nào ủng hộ ý tưởng này. Cách trình bày nên chọn theo nội dung: học bản đồ thì cần nhìn, học phát âm thì cần nghe.',
    source: 'Pashler và cộng sự, 2008',
  },
  {
    id: 'xa-gian',
    claim: 'Đang giận thì cứ đấm gối, la hét cho hả, cơn giận sẽ nguôi nhanh hơn.',
    truth: false,
    explain:
      'Trong một thí nghiệm, có nhóm đấm bao cát trong lúc nghĩ về kẻ vừa chọc tức mình. Họ lại giận hơn và hung hăng hơn nhóm chỉ ngồi yên vài phút. "Xả" kiểu này giữ cho cơ thể ở trạng thái kích động và nuôi cơn giận. Hít thở chậm, thư giãn hay tạm dừng vài phút có ích hơn.',
    source: 'Bushman, 2002; Kjærvik & Bushman, 2024',
  },
  {
    id: 'da-nhiem',
    claim: 'Chuyển qua chuyển lại giữa nhiều việc khiến bạn chậm hơn so với làm xong từng việc một.',
    truth: true,
    explain:
      'Thứ ta gọi là đa nhiệm thực ra là chuyển qua chuyển lại giữa các việc. Mỗi lần chuyển, não mất một khoảng thời gian để đổi mục tiêu và đổi quy tắc. Việc càng phức tạp thì cái giá này càng lớn.',
    source: 'Rubinstein, Meyer & Evans, 2001',
  },
  {
    id: 'nao-trai-nao-phai',
    claim: 'Người thuận não trái thì giỏi logic, người thuận não phải thì giàu sáng tạo.',
    truth: false,
    explain:
      'Một số chức năng có nghiêng về một bán cầu, ví dụ ngôn ngữ thường thiên về bên trái. Nhưng một nghiên cứu đã phân tích ảnh quét não của hơn 1.000 người. Nó không thấy bằng chứng rằng có kiểu người "não trái" hay "não phải". Cả logic lẫn sáng tạo đều cần hai nửa não phối hợp.',
    source: 'Nielsen và cộng sự, 2013',
  },
  {
    id: 'ky-uc-may-quay',
    claim: 'Trí nhớ giống máy quay phim: chuyện đã ghi lại thì khi nhớ ra sẽ y như lúc xảy ra.',
    truth: false,
    explain:
      'Mỗi lần nhớ lại, não dựng lại ký ức từ nhiều mảnh ghép và có thể trộn thêm thông tin mới. Trong một thí nghiệm kinh điển, người ta đổi đúng một từ trong câu hỏi về vụ va chạm xe. Vậy là có thêm nhiều người "nhớ" ra kính vỡ, dù trong phim không hề có. Một ký ức sống động và chắc chắn vẫn có thể sai.',
    source: 'Loftus & Palmer, 1974',
  },
  {
    id: 'tu-kiem-tra',
    claim: 'Gấp sách lại và tự kiểm tra giúp nhớ lâu hơn là đọc đi đọc lại.',
    truth: true,
    explain:
      'Trong một thí nghiệm, đọc lại cho kết quả nhỉnh hơn sau 5 phút. Nhưng một tuần sau, phần đã tự kiểm tra được nhớ nhiều hơn rõ rệt. Cố lôi kiến thức ra khỏi đầu làm đường dẫn tới nó vững hơn. Đọc lại thì dễ chịu và tạo cảm giác "mình thuộc rồi", nhưng cảm giác ấy hay đánh lừa.',
    source: 'Roediger & Karpicke, 2006',
  },
  {
    id: 'trai-dau-hut-nhau',
    claim: 'Trong tình yêu, trái dấu thì hút nhau.',
    truth: false,
    explain:
      'Theo một bản tổng hợp hơn 300 nghiên cứu, người ta thường bị thu hút bởi người giống mình về quan điểm, giá trị và sở thích. Với những cặp đã gắn bó, điều quan trọng là hai người cảm thấy mình giống nhau. Mức giống nhau đo được thì ít quan trọng hơn. Bản tổng hợp này không thấy sự trái ngược kéo hai người lại gần nhau.',
    source: 'Montoya, Horton & Kirchner, 2008',
  },
  {
    id: 'hai-muoi-mot-ngay',
    claim: 'Chỉ cần kiên trì đúng 21 ngày là hình thành được một thói quen mới.',
    truth: false,
    explain:
      'Con số 21 bắt nguồn từ quan sát của một bác sĩ phẫu thuật thẩm mỹ năm 1960. Nó không đến từ nghiên cứu về thói quen. Khi theo dõi thực tế, trung vị là 66 ngày. Con số dao động từ 18 đến khoảng 254 ngày, trong đó mức cao nhất là ước tính. Sau ba tuần mà chưa thành nếp là chuyện bình thường.',
    source: 'Lally và cộng sự, 2010',
  },
  {
    id: 'mim-cuoi',
    claim: 'Chủ động mỉm cười có thể khiến bạn thấy vui hơn một chút.',
    truth: true,
    explain:
      'Một nghiên cứu hợp tác đã thử trên gần 4.000 người ở 19 nước. Khi làm theo một nét mặt cười, người ta thấy vui hơn so với khi giữ mặt bình thường. Tuy vậy hiệu ứng rất nhỏ. Mỉm cười không thay thế được việc chăm sóc tinh thần, và không ai cần ép mình cười khi đang buồn.',
    source: 'Coles và cộng sự, 2022',
  },
  {
    id: 'mozart',
    claim: 'Cho trẻ nghe nhạc Mozart sẽ giúp trẻ thông minh hơn.',
    truth: false,
    explain:
      'Nghiên cứu gốc năm 1993 làm trên sinh viên đại học. Nó chỉ thấy điểm một bài kiểm tra không gian nhích lên trong khoảng 10 đến 15 phút. Tổng hợp các nghiên cứu về sau hầu như không thấy hiệu ứng riêng nào của Mozart. Âm nhạc vẫn đáng nghe vì niềm vui nó đem lại.',
    source: 'Pietschnig, Voracek & Formann, 2010',
  },
  {
    id: 'may-phat-hien-noi-doi',
    claim: 'Máy phát hiện nói dối cho biết chính xác ai đang nói dối.',
    truth: false,
    explain:
      'Máy chỉ đo nhịp tim, nhịp thở và mồ hôi, tức là mức căng thẳng của cơ thể chứ không đo được lời nói dối. Người ngay mà lo lắng có thể bị "bắt", còn người nói dối bình tĩnh có thể lọt. Hội đồng Nghiên cứu Quốc gia Hoa Kỳ kết luận độ chính xác của máy không đủ để dùng vào việc sàng lọc nhân sự.',
    source: 'Hội đồng Nghiên cứu Quốc gia Hoa Kỳ, 2003',
  },
  {
    id: 'van-dong-tram-cam',
    claim: 'Vận động thể chất đều đặn có thể giúp giảm các triệu chứng trầm cảm.',
    truth: true,
    explain:
      'Nhiều bản tổng hợp cho thấy vận động có thể giúp giảm triệu chứng trầm cảm và lo âu, dù chất lượng bằng chứng chưa cao. Vận động là phần bổ trợ, không thay cho trị liệu tâm lý hay thuốc. Đừng tự ý ngừng thuốc. Nếu lúc này bạn chưa vận động nổi, đó không phải lỗi của bạn.',
    source: 'Singh và cộng sự, 2023',
  },
  {
    id: 'tam-than-phan-liet',
    claim: 'Tâm thần phân liệt nghĩa là một người có nhiều nhân cách.',
    truth: false,
    explain:
      'Đây là hai tình trạng khác nhau. Người sống với tâm thần phân liệt có thể gặp ảo giác, hoang tưởng hoặc suy nghĩ rối loạn. Họ không "chia" thành nhiều con người. Chữ "phân liệt" chỉ sự rời rạc giữa suy nghĩ, cảm xúc và nhận thức. Khi được điều trị và hỗ trợ, nhiều người có cuộc sống ổn định.',
    source: 'DSM-5-TR, Hiệp hội Tâm thần học Hoa Kỳ, 2022',
  },
  {
    id: 'hoi-ve-tu-tu',
    claim: 'Hỏi thẳng một người đang khủng hoảng về ý định tự tử sẽ gieo ý nghĩ đó vào đầu họ.',
    truth: false,
    explain:
      'Tổng quan các nghiên cứu không tìm thấy bằng chứng nào cho thấy việc hỏi làm tăng ý nghĩ tự tử. Được hỏi một cách quan tâm và không phán xét có thể giúp người ta nhẹ lòng hơn. Nếu bạn lo cho ai đó, hãy hỏi và lắng nghe. Đừng để họ một mình lúc nguy cấp, và cùng họ liên hệ chuyên gia tâm lý hoặc bác sĩ. Trường hợp khẩn cấp, hãy gọi 115 hoặc 113, hay đưa họ tới bệnh viện gần nhất. Nếu người đó dưới 18 tuổi, có thể gọi thêm 111.',
    source: 'Dazzi và cộng sự, 2014',
  },
];
