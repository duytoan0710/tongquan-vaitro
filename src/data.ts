import {
  BrainCircuit,
  Target,
  Presentation,
  Users,
  Palette,
  Code,
  Layers,
  CheckSquare,
  BarChart,
  LucideIcon,
  Server,
  ShieldCheck,
  Cpu
} from 'lucide-react';

export interface RoleGroup {
  id: string;
  name: string;
  description: string;
}

export const roleGroups: RoleGroup[] = [
  { id: 'product', name: 'Sản phẩm & Phân tích', description: 'Định hướng sản phẩm và phân tích yêu cầu' },
  { id: 'management', name: 'Quản lý & Quy trình', description: 'Quản lý tiến độ, nguồn lực và quy trình làm việc' },
  { id: 'engineering', name: 'Thiết kế & Phát triển', description: 'Thiết kế giao diện, kiến trúc và lập trình' },
  { id: 'quality', name: 'Đảm bảo chất lượng', description: 'Kiểm thử và đảm bảo chất lượng phần mềm' },
  { id: 'data', name: 'Dữ liệu', description: 'Phân tích và khai thác dữ liệu' },
  { id: 'infrastructure', name: 'Hạ tầng & Bảo mật', description: 'Vận hành hệ thống, server và an toàn thông tin' }
];

export interface CareerStep {
  title: string;
  description?: string;
}

export interface Role {
  id: string;
  groupId: string;
  nameEn: string;
  nameVn: string;
  definition: string;
  responsibilities: string[];
  careerPath: string | CareerStep[];
  interactionWithBA: string;
  icon: LucideIcon;
  color: string;
  lightColor: string;
  borderColor: string;
}

export const roles: Role[] = [
  {
    id: 'ba',
    groupId: 'product',
    nameEn: 'Business Analyst (BA)',
    nameVn: 'Chuyên viên Phân tích Nghiệp vụ',
    definition: 'Cầu nối giữa khách hàng/nghiệp vụ và đội ngũ kỹ thuật. BA hiểu rõ vấn đề của doanh nghiệp và chuyển hóa chúng thành các yêu cầu phần mềm rõ ràng.',
    responsibilities: [
      'Làm việc với khách hàng để lấy yêu cầu (Elicitation).',
      'Phân tích, mô hình hóa quy trình nghiệp vụ và thiết kế giải pháp.',
      'Viết tài liệu đặc tả yêu cầu (SRS, User Stories).',
      'Hỗ trợ giải đáp thắc mắc cho team Dev và Tester trong quá trình làm việc.'
    ],
    careerPath: [
      {
        title: 'Fresher BA',
        description: 'Mới ra trường hoặc chuyển ngành, làm quen với quy trình, hỗ trợ viết tài liệu cơ bản và thu thập yêu cầu dưới sự hướng dẫn.'
      },
      {
        title: 'Junior BA',
        description: 'Đã có kinh nghiệm cơ bản, có thể tự lấy yêu cầu cho các tính năng nhỏ, viết tài liệu (SRS, User Story) và làm việc trực tiếp với dev/test.'
      },
      {
        title: 'Senior BA',
        description: 'Quản lý yêu cầu của các dự án lớn/phức tạp, tư vấn giải pháp nghiệp vụ cho khách hàng, tối ưu hóa quy trình và đào tạo các BA cấp dưới.'
      },
      {
        title: 'Lead BA',
        description: 'Quản lý đội ngũ BA, xây dựng quy chuẩn/tài liệu cho team, tham gia vào giai đoạn pre-sales và định hình kiến trúc nghiệp vụ tổng thể.'
      },
      {
        title: 'Product Owner / Project Manager',
        description: 'Chuyển hướng sang quản lý sản phẩm (PO) quyết định tính năng, hoặc quản lý dự án (PM) kiểm soát tiến độ và nguồn lực.'
      }
    ],
    interactionWithBA: 'Là chính bạn! Bạn là trung tâm giao tiếp, đảm bảo team kỹ thuật làm đúng thứ khách hàng cần và khách hàng hiểu được những gì team kỹ thuật đang làm.',
    icon: BrainCircuit,
    color: 'text-indigo-600',
    lightColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200'
  },
  {
    id: 'po',
    groupId: 'product',
    nameEn: 'Product Owner (PO)',
    nameVn: 'Đại diện Sản phẩm',
    definition: 'Người đại diện cho tiếng nói của khách hàng và doanh nghiệp. PO chịu trách nhiệm tối đa hóa giá trị của sản phẩm và quản lý Product Backlog.',
    responsibilities: [
      'Xác định tầm nhìn và chiến lược cho sản phẩm.',
      'Quản lý và sắp xếp độ ưu tiên cho các tính năng (Product Backlog).',
      'Nghiệm thu các tính năng do team phát triển hoàn thành.',
      'Đảm bảo sản phẩm mang lại giá trị kinh doanh (ROI).'
    ],
    careerPath: [
      {
        title: 'Business Analyst / Junior PO',
        description: 'Hỗ trợ PO quản lý backlog, viết user story, thu thập phản hồi từ người dùng và phân tích thị trường.'
      },
      {
        title: 'Product Owner',
        description: 'Chịu trách nhiệm chính về sản phẩm/tính năng, quản lý Product Backlog, làm việc với Stakeholders để tối đa hóa giá trị sản phẩm.'
      },
      {
        title: 'Senior PO',
        description: 'Quản lý các sản phẩm cốt lõi hoặc nhiều sản phẩm cùng lúc. Định hướng chiến lược sản phẩm ngắn hạn và dài hạn.'
      },
      {
        title: 'Product Manager',
        description: 'Quản lý vòng đời sản phẩm từ chiến lược, định vị thị trường đến P&L (Lợi nhuận & Chi phí). Tập trung nhiều hơn vào thị trường và khách hàng.'
      },
      {
        title: 'Head of Product',
        description: 'Lãnh đạo cấp cao, định hình tầm nhìn và chiến lược sản phẩm cho toàn bộ công ty, quản lý đội ngũ PO/PM.'
      }
    ],
    interactionWithBA: 'PO quyết định "Tính năng nào mang lại giá trị cao nhất cần ưu tiên làm trước" (What & Why), còn BA giúp PO làm rõ "Làm như thế nào về mặt nghiệp vụ" (How in business logic). Lưu ý: Việc lên lịch trình (When) và quản lý tiến độ là trách nhiệm của PM/Scrum Master. Ở nhiều công ty, BA có thể kiêm nhiệm vai trò PO.',
    icon: Target,
    color: 'text-rose-600',
    lightColor: 'bg-rose-50',
    borderColor: 'border-rose-200'
  },
  {
    id: 'pm',
    groupId: 'management',
    nameEn: 'Project Manager (PM)',
    nameVn: 'Quản lý Dự án',
    definition: 'Người chịu trách nhiệm tổng thể về việc lập kế hoạch, thực thi và đóng dự án. Đảm bảo dự án hoàn thành đúng hạn, trong ngân sách và đạt chất lượng.',
    responsibilities: [
      'Lập kế hoạch dự án (thời gian, chi phí, nguồn lực).',
      'Quản lý rủi ro và giải quyết các vấn đề phát sinh (Issues).',
      'Giao tiếp tiến độ với các bên liên quan (Stakeholders).',
      'Đảm bảo team làm việc hiệu quả và gắn kết.'
    ],
    careerPath: [
      {
        title: 'Project Coordinator / Junior PM',
        description: 'Hỗ trợ PM quản lý tài liệu, lịch họp, theo dõi tiến độ các task nhỏ. Thường dành cho người mới bắt đầu hoặc chuyển ngành.'
      },
      {
        title: 'Project Manager',
        description: 'Quản lý toàn bộ vòng đời dự án từ lập kế hoạch, thực thi đến đóng dự án. Chịu trách nhiệm về tiến độ, chi phí và chất lượng.'
      },
      {
        title: 'Senior PM',
        description: 'Quản lý các dự án lớn, phức tạp hoặc nhiều dự án cùng lúc. Có khả năng xử lý khủng hoảng và tư vấn quy trình cho tổ chức.'
      },
      {
        title: 'Head of PMO / Delivery Manager / Program Manager',
        description: 'Quản lý cấp cao. Head of PMO xây dựng chuẩn mực quản lý dự án cho công ty. Delivery Manager chịu trách nhiệm về toàn bộ hoạt động sản xuất/phân phối. Program Manager quản lý một chuỗi các dự án có liên quan với nhau.'
      }
    ],
    interactionWithBA: 'PM quản lý "Tiến độ & Nguồn lực", BA quản lý "Phạm vi & Yêu cầu". Cả hai phối hợp chặt chẽ để đảm bảo dự án không bị trễ hạn do yêu cầu thay đổi (Scope creep).',
    icon: Presentation,
    color: 'text-blue-600',
    lightColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  {
    id: 'sm',
    groupId: 'management',
    nameEn: 'Scrum Master',
    nameVn: 'Điều phối viên Scrum',
    definition: 'Người bảo vệ và thúc đẩy quy trình Agile/Scrum. Họ giúp team hiểu và áp dụng đúng Scrum, đồng thời loại bỏ các rào cản cản trở công việc của team.',
    responsibilities: [
      'Tổ chức và điều phối các buổi họp Scrum (Daily, Planning, Review, Retrospective).',
      'Huấn luyện (Coach) team về tư duy Agile và tự quản trị (Self-organizing).',
      'Bảo vệ team khỏi những gián đoạn từ bên ngoài.',
      'Loại bỏ các rào cản (Impediments) để team làm việc trơn tru.'
    ],
    careerPath: [
      {
        title: 'Scrum Master',
        description: 'Đảm bảo team tuân thủ quy trình Agile/Scrum, loại bỏ các trở ngại (impediments) và tổ chức các buổi lễ Scrum.'
      },
      {
        title: 'Senior Scrum Master',
        description: 'Quản lý nhiều team Scrum cùng lúc, giải quyết các vấn đề phức tạp và tối ưu hóa quy trình làm việc.'
      },
      {
        title: 'Agile Coach',
        description: 'Huấn luyện và định hướng cho toàn bộ tổ chức về tư duy và thực hành Agile, không chỉ giới hạn trong team phát triển.'
      },
      {
        title: 'Enterprise Agile Coach',
        description: 'Lãnh đạo việc chuyển đổi Agile ở quy mô doanh nghiệp lớn, làm việc trực tiếp với ban giám đốc để thay đổi văn hóa công ty.'
      }
    ],
    interactionWithBA: 'Scrum Master giúp BA (hoặc PO) tổ chức các buổi làm mịn yêu cầu (Backlog Refinement) hiệu quả và đảm bảo BA không bị quá tải bởi các quy trình rườm rà.',
    icon: Users,
    color: 'text-emerald-600',
    lightColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200'
  },
  {
    id: 'uiux',
    groupId: 'engineering',
    nameEn: 'UI/UX Designer',
    nameVn: 'Thiết kế Giao diện & Trải nghiệm',
    definition: 'Người thiết kế cách người dùng tương tác với phần mềm (UX) và giao diện trực quan của phần mềm (UI), đảm bảo sản phẩm dễ sử dụng và đẹp mắt.',
    responsibilities: [
      'Nghiên cứu hành vi người dùng (User Research).',
      'Thiết kế luồng người dùng (User Flow) và Wireframe.',
      'Thiết kế giao diện chi tiết (Mockup, Prototype) trên Figma/Sketch.',
      'Đảm bảo tính nhất quán về mặt hình ảnh (Design System).'
    ],
    careerPath: [
      {
        title: 'Junior UI/UX',
        description: 'Hỗ trợ thiết kế giao diện cơ bản, làm quen với design system và thực hiện các task nhỏ dưới sự hướng dẫn.'
      },
      {
        title: 'UI/UX Designer',
        description: 'Thiết kế giao diện và trải nghiệm người dùng hoàn chỉnh cho các tính năng, tạo wireframe, prototype và hand-off cho dev.'
      },
      {
        title: 'Senior UI/UX',
        description: 'Giải quyết các bài toán thiết kế phức tạp, xây dựng và duy trì Design System, tối ưu hóa trải nghiệm dựa trên dữ liệu.'
      },
      {
        title: 'Product Designer',
        description: 'Tham gia sâu vào chiến lược sản phẩm, kết hợp tư duy kinh doanh và thiết kế để tạo ra sản phẩm có giá trị cao.'
      },
      {
        title: 'UX Researcher / Design Lead',
        description: 'Nghiên cứu chuyên sâu về hành vi người dùng (UX Researcher) hoặc quản lý đội ngũ thiết kế, định hướng phong cách (Design Lead).'
      }
    ],
    interactionWithBA: 'BA cung cấp luồng nghiệp vụ (Business Flow) và yêu cầu dữ liệu. UI/UX Designer dựa vào đó để vẽ ra màn hình. BA và UI/UX phối hợp để chốt giao diện với khách hàng.',
    icon: Palette,
    color: 'text-fuchsia-600',
    lightColor: 'bg-fuchsia-50',
    borderColor: 'border-fuchsia-200'
  },
  {
    id: 'dev',
    groupId: 'engineering',
    nameEn: 'Software Developer',
    nameVn: 'Lập trình viên (Front-end/Back-end/Mobile)',
    definition: 'Người trực tiếp viết mã nguồn (code) để biến các yêu cầu và thiết kế thành phần mềm hoạt động thực tế.',
    responsibilities: [
      'Viết code xây dựng các tính năng của phần mềm.',
      'Sửa lỗi (Fix bugs) do Tester báo cáo.',
      'Tối ưu hóa hiệu năng và bảo mật của ứng dụng.',
      'Viết Unit Test để đảm bảo code hoạt động đúng.'
    ],
    careerPath: [
      {
        title: 'Intern/Fresher',
        description: 'Làm quen với dự án thực tế, học hỏi công nghệ, quy trình code và fix các bug nhỏ.'
      },
      {
        title: 'Junior Developer',
        description: 'Phát triển các tính năng cơ bản, viết unit test và làm việc dưới sự hướng dẫn của Senior.'
      },
      {
        title: 'Middle Developer',
        description: 'Tự chủ trong việc phát triển các tính năng phức tạp, tối ưu hóa code và hỗ trợ các bạn Junior.'
      },
      {
        title: 'Senior Developer',
        description: 'Thiết kế kiến trúc cho các module, giải quyết các bài toán khó về hiệu năng, review code và mentoring.'
      },
      {
        title: 'Technical Lead / Engineering Manager',
        description: 'Định hướng công nghệ cho dự án (Tech Lead) hoặc quản lý con người, xây dựng đội ngũ kỹ thuật (Engineering Manager).'
      }
    ],
    interactionWithBA: 'Dev đọc tài liệu của BA để code. BA phải giải thích logic nghiệp vụ cho Dev hiểu. Nếu Dev thấy yêu cầu vô lý hoặc khó làm, họ sẽ phản hồi để BA điều chỉnh.',
    icon: Code,
    color: 'text-cyan-600',
    lightColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200'
  },
  {
    id: 'sa',
    groupId: 'engineering',
    nameEn: 'Solution Architect',
    nameVn: 'Kiến trúc sư Giải pháp',
    definition: 'Người thiết kế kiến trúc kỹ thuật tổng thể cho hệ thống, quyết định sử dụng công nghệ nào, cơ sở dữ liệu gì để đáp ứng yêu cầu dự án.',
    responsibilities: [
      'Lựa chọn công nghệ (Tech stack) phù hợp.',
      'Thiết kế kiến trúc hệ thống (System Architecture), cơ sở dữ liệu.',
      'Đảm bảo hệ thống có khả năng mở rộng (Scalability) và bảo mật.',
      'Giải quyết các bài toán kỹ thuật hóc búa nhất.'
    ],
    careerPath: [
      {
        title: 'Senior Developer / Tech Lead',
        description: 'Có nền tảng kỹ thuật vững chắc, hiểu sâu về hệ thống và bắt đầu tham gia vào việc thiết kế kiến trúc.'
      },
      {
        title: 'Solution Architect',
        description: 'Thiết kế kiến trúc tổng thể cho một giải pháp/dự án cụ thể, lựa chọn công nghệ và đảm bảo tính khả thi.'
      },
      {
        title: 'Enterprise Architect',
        description: 'Quy hoạch kiến trúc công nghệ cho toàn bộ doanh nghiệp, đảm bảo các hệ thống giao tiếp tốt với nhau và phù hợp với chiến lược kinh doanh.'
      },
      {
        title: 'CTO (Chief Technology Officer)',
        description: 'Giám đốc công nghệ, chịu trách nhiệm cao nhất về chiến lược công nghệ, R&D và định hướng kỹ thuật cho toàn công ty.'
      }
    ],
    interactionWithBA: 'BA đưa ra các yêu cầu phi chức năng (Non-functional requirements) như: hệ thống phải chịu được 10.000 user cùng lúc. SA sẽ thiết kế hệ thống để đáp ứng con số đó.',
    icon: Layers,
    color: 'text-amber-600',
    lightColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  {
    id: 'qa',
    groupId: 'quality',
    nameEn: 'QA / Tester',
    nameVn: 'Chuyên viên Kiểm thử Chất lượng',
    definition: 'Người kiểm tra phần mềm để tìm ra lỗi (bugs) trước khi giao cho khách hàng, đảm bảo phần mềm hoạt động đúng như thiết kế.',
    responsibilities: [
      'Đọc tài liệu yêu cầu để viết kịch bản kiểm thử (Test Cases).',
      'Thực hiện test (Manual hoặc Automation) trên phần mềm.',
      'Báo cáo lỗi (Log bugs) cho Developer sửa.',
      'Đảm bảo chất lượng sản phẩm đầu ra (Quality Assurance).'
    ],
    careerPath: [
      {
        title: 'Fresher/Junior Tester',
        description: 'Thực hiện test thủ công (Manual Test) theo test case có sẵn, log bug và kiểm tra lại sau khi dev fix.'
      },
      {
        title: 'Senior QA',
        description: 'Lên kế hoạch test (Test Plan), thiết kế test case phức tạp, phân tích rủi ro và đảm bảo chất lượng tổng thể của tính năng.'
      },
      {
        title: 'Automation QA',
        description: 'Viết script kiểm thử tự động (Automation Test) để tăng tốc độ và độ chính xác của quá trình regression test.'
      },
      {
        title: 'QA Lead',
        description: 'Quản lý team QA, xây dựng quy trình kiểm thử chuẩn, đánh giá chất lượng sản phẩm trước khi release.'
      },
      {
        title: 'QA Manager',
        description: 'Quản lý toàn bộ hoạt động đảm bảo chất lượng của tổ chức, xây dựng chiến lược chất lượng dài hạn.'
      }
    ],
    interactionWithBA: 'Tester dùng tài liệu của BA làm "đáp án chuẩn" để test. Nếu phần mềm chạy khác với tài liệu, đó là Bug. BA và Tester thường xuyên trao đổi để làm rõ các trường hợp ngoại lệ (Edge cases).',
    icon: CheckSquare,
    color: 'text-red-600',
    lightColor: 'bg-red-50',
    borderColor: 'border-red-200'
  },
  {
    id: 'da',
    groupId: 'data',
    nameEn: 'Data Analyst (DA)',
    nameVn: 'Chuyên viên Phân tích Dữ liệu',
    definition: 'Người thu thập, xử lý và phân tích dữ liệu để tìm ra các thông tin chi tiết (insights), giúp doanh nghiệp đưa ra quyết định dựa trên dữ liệu.',
    responsibilities: [
      'Truy xuất dữ liệu từ cơ sở dữ liệu (SQL).',
      'Trực quan hóa dữ liệu bằng các Dashboard (PowerBI, Tableau).',
      'Phân tích xu hướng và báo cáo hiệu quả kinh doanh.',
      'Đề xuất các hành động cải thiện dựa trên số liệu.'
    ],
    careerPath: [
      {
        title: 'Junior DA',
        description: 'Làm sạch dữ liệu, tạo các báo cáo (dashboard) cơ bản và hỗ trợ phân tích theo yêu cầu.'
      },
      {
        title: 'Senior DA',
        description: 'Phân tích dữ liệu phức tạp, tìm ra insight kinh doanh, đề xuất giải pháp dựa trên dữ liệu cho ban giám đốc.'
      },
      {
        title: 'Data Scientist / Data Engineer',
        description: 'Chuyển hướng sang xây dựng mô hình dự đoán (Data Scientist) hoặc xây dựng hạ tầng dữ liệu (Data Engineer).'
      },
      {
        title: 'Chief Data Officer (CDO)',
        description: 'Giám đốc dữ liệu, chịu trách nhiệm về chiến lược dữ liệu, quản trị dữ liệu và khai thác giá trị từ dữ liệu cho toàn công ty.'
      }
    ],
    interactionWithBA: 'BA thiết kế hệ thống để thu thập dữ liệu, DA sử dụng dữ liệu đó để phân tích. DA có thể cung cấp số liệu thực tế để BA đề xuất các tính năng mới cho sản phẩm.',
    icon: BarChart,
    color: 'text-orange-600',
    lightColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
  {
    id: 'ds',
    groupId: 'data',
    nameEn: 'Data Scientist / AI Engineer',
    nameVn: 'Nhà Khoa học Dữ liệu / Kỹ sư AI',
    definition: 'Sử dụng toán học, thống kê và Machine Learning để xây dựng các mô hình dự đoán, AI giúp tự động hóa và thông minh hóa sản phẩm.',
    responsibilities: [
      'Làm sạch và chuẩn bị dữ liệu lớn (Big Data).',
      'Huấn luyện (Train) các mô hình Machine Learning / Deep Learning.',
      'Đánh giá và tối ưu hóa độ chính xác của mô hình.',
      'Đưa mô hình AI vào tích hợp với phần mềm thực tế.'
    ],
    careerPath: [
      {
        title: 'Junior Data Scientist',
        description: 'Hỗ trợ thu thập, làm sạch dữ liệu và huấn luyện các mô hình Machine Learning cơ bản.'
      },
      {
        title: 'Data Scientist',
        description: 'Xây dựng, tối ưu hóa các mô hình dự đoán, phân tích thống kê và đưa mô hình vào ứng dụng thực tế.'
      },
      {
        title: 'Senior / Principal Data Scientist',
        description: 'Nghiên cứu các thuật toán AI/ML tiên tiến, giải quyết các bài toán dữ liệu khó nhất của công ty, định hướng công nghệ.'
      },
      {
        title: 'Head of AI/Data',
        description: 'Lãnh đạo bộ phận AI/Dữ liệu, xây dựng chiến lược ứng dụng AI vào sản phẩm và vận hành doanh nghiệp.'
      }
    ],
    interactionWithBA: 'BA xác định bài toán kinh doanh (VD: Cần dự đoán khách hàng rời bỏ). Data Scientist sẽ dùng dữ liệu để giải bài toán đó bằng AI.',
    icon: Cpu,
    color: 'text-violet-600',
    lightColor: 'bg-violet-50',
    borderColor: 'border-violet-200'
  },
  {
    id: 'devops',
    groupId: 'infrastructure',
    nameEn: 'DevOps Engineer',
    nameVn: 'Kỹ sư DevOps',
    definition: 'Cầu nối giữa phát triển (Dev) và vận hành (Ops). Họ tự động hóa quy trình triển khai phần mềm và quản lý cơ sở hạ tầng (Cloud/Server).',
    responsibilities: [
      'Xây dựng hệ thống CI/CD (Tích hợp và Triển khai liên tục).',
      'Quản lý và cấu hình server, cloud (AWS, Azure, GCP).',
      'Giám sát hệ thống (Monitoring) và xử lý sự cố (Troubleshooting).',
      'Tối ưu hóa chi phí và hiệu năng hạ tầng.'
    ],
    careerPath: [
      {
        title: 'System Admin / Junior DevOps',
        description: 'Quản trị server cơ bản, hỗ trợ deploy ứng dụng và giám sát hệ thống.'
      },
      {
        title: 'DevOps Engineer',
        description: 'Xây dựng pipeline CI/CD, tự động hóa quy trình deploy, quản lý hạ tầng bằng code (IaC) và đảm bảo uptime.'
      },
      {
        title: 'Senior DevOps',
        description: 'Thiết kế hạ tầng cloud phức tạp, tối ưu hóa chi phí, đảm bảo khả năng mở rộng (scalability) và bảo mật.'
      },
      {
        title: 'Cloud Architect / Head of Infrastructure',
        description: 'Quy hoạch kiến trúc Cloud tổng thể, quản lý toàn bộ hệ thống hạ tầng và đội ngũ DevOps/SysAdmin.'
      }
    ],
    interactionWithBA: 'BA ít làm việc trực tiếp với DevOps. Tuy nhiên, DevOps đảm bảo môi trường để sản phẩm mà BA thiết kế có thể chạy mượt mà và đến tay người dùng nhanh nhất.',
    icon: Server,
    color: 'text-teal-600',
    lightColor: 'bg-teal-50',
    borderColor: 'border-teal-200'
  },
  {
    id: 'security',
    groupId: 'infrastructure',
    nameEn: 'Security Engineer',
    nameVn: 'Kỹ sư Bảo mật',
    definition: 'Người bảo vệ hệ thống phần mềm và dữ liệu khỏi các cuộc tấn công mạng, rò rỉ thông tin và các lỗ hổng bảo mật.',
    responsibilities: [
      'Tìm kiếm và vá các lỗ hổng bảo mật (Penetration Testing).',
      'Thiết lập tường lửa, mã hóa dữ liệu và các tiêu chuẩn an toàn.',
      'Theo dõi và ứng phó với các sự cố an ninh mạng.',
      'Đào tạo nhận thức bảo mật cho đội ngũ phát triển.'
    ],
    careerPath: [
      {
        title: 'Junior Security',
        description: 'Thực hiện rà soát lỗ hổng cơ bản, theo dõi cảnh báo bảo mật và hỗ trợ xử lý sự cố.'
      },
      {
        title: 'Security Engineer',
        description: 'Thực hiện Penetration Testing (Pentest), đánh giá bảo mật ứng dụng, thiết lập các hệ thống phòng thủ (WAF, IDS/IPS).'
      },
      {
        title: 'Security Architect',
        description: 'Thiết kế kiến trúc bảo mật tổng thể cho hệ thống, xây dựng tiêu chuẩn bảo mật (DevSecOps) cho quy trình phát triển.'
      },
      {
        title: 'Chief Information Security Officer (CISO)',
        description: 'Giám đốc an toàn thông tin, chịu trách nhiệm cao nhất về chiến lược bảo mật, tuân thủ pháp luật và quản lý rủi ro an ninh mạng.'
      }
    ],
    interactionWithBA: 'BA phải thu thập các yêu cầu phi chức năng về bảo mật (VD: dữ liệu thẻ tín dụng phải được mã hóa). Security Engineer sẽ kiểm tra xem hệ thống có đáp ứng các yêu cầu đó không.',
    icon: ShieldCheck,
    color: 'text-slate-700',
    lightColor: 'bg-slate-100',
    borderColor: 'border-slate-300'
  }
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Trong dự án Agile/Scrum, ai là người chịu trách nhiệm quản lý và sắp xếp độ ưu tiên cho Product Backlog?',
    options: ['Business Analyst (BA)', 'Project Manager (PM)', 'Product Owner (PO)', 'Scrum Master'],
    correctAnswer: 2,
    explanation: 'Product Owner (PO) là người đại diện cho khách hàng, quyết định tính năng nào cần làm trước, tính năng nào làm sau để tối đa hóa giá trị sản phẩm.'
  },
  {
    id: 2,
    question: 'Vai trò nào tập trung vào việc thiết kế trải nghiệm người dùng và giao diện trực quan của phần mềm?',
    options: ['Solution Architect', 'UI/UX Designer', 'Front-end Developer', 'Business Analyst'],
    correctAnswer: 1,
    explanation: 'UI/UX Designer chịu trách nhiệm nghiên cứu hành vi người dùng, vẽ wireframe và thiết kế giao diện (UI) để đảm bảo phần mềm dễ sử dụng và đẹp mắt.'
  },
  {
    id: 3,
    question: 'Sự khác biệt chính giữa Project Manager (PM) và Business Analyst (BA) là gì?',
    options: [
      'PM quản lý tiến độ và nguồn lực, BA quản lý yêu cầu và phạm vi sản phẩm.',
      'PM viết code, BA kiểm thử phần mềm.',
      'PM làm việc với khách hàng, BA chỉ làm việc với Developer.',
      'Không có sự khác biệt, hai vai trò này là một.'
    ],
    correctAnswer: 0,
    explanation: 'PM tập trung vào việc quản lý dự án (thời gian, chi phí, con người), trong khi BA tập trung vào việc phân tích và thiết kế giải pháp/yêu cầu cho sản phẩm.'
  },
  {
    id: 4,
    question: 'Ai là người quyết định sử dụng ngôn ngữ lập trình nào, cơ sở dữ liệu gì để hệ thống có thể chịu tải được 1 triệu người dùng?',
    options: ['Software Developer', 'Data Analyst', 'Product Owner', 'Solution Architect'],
    correctAnswer: 3,
    explanation: 'Solution Architect (Kiến trúc sư Giải pháp) là người thiết kế kiến trúc kỹ thuật tổng thể, lựa chọn công nghệ để đảm bảo hệ thống bảo mật và có khả năng mở rộng (Scalability).'
  },
  {
    id: 5,
    question: 'Lộ trình thăng tiến (Career Path) phổ biến của một Tester là gì?',
    options: [
      'Tester ➔ UI/UX Designer ➔ Product Owner',
      'Tester ➔ Senior QA ➔ Automation QA / QA Lead ➔ QA Manager',
      'Tester ➔ Data Analyst ➔ Data Scientist',
      'Tester ➔ Scrum Master ➔ Agile Coach'
    ],
    correctAnswer: 1,
    explanation: 'Một Tester thường phát triển lên Senior QA, sau đó có thể rẽ nhánh sang Automation QA (viết code test tự động) hoặc lên làm quản lý (QA Lead/Manager).'
  }
];
