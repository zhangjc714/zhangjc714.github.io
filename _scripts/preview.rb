# frozen_string_literal: true

require "fileutils"
require "socket"

$stdout.sync = true
FileUtils.mkdir_p(".jekyll-cache")
port_file = ".jekyll-cache/preview.port"

def open_home(port)
  url = "http://127.0.0.1:#{port}/"
  puts "本地预览  #{url}"
  warn "请在浏览器中打开上面的地址。" unless system("start", url)
end

File.open(".jekyll-cache/preview.lock", "a") do |lock|
  unless lock.flock(File::LOCK_EX | File::LOCK_NB)
    # A second double-click can arrive while the first build is still running.
    100.times do
      if File.file?(port_file)
        open_home(Integer(File.read(port_file)))
        exit
      end
      sleep 0.1
    end
    abort "网站还在生成，请查看第一个预览窗口。"
  end

  FileUtils.rm_f(port_file)
  # The local portable runtime keeps the site's gems outside the repository.
  if ENV["PREVIEW_RUNTIME"]
    runtime = File.expand_path(ENV.fetch("PREVIEW_RUNTIME"))
    $LOAD_PATH.unshift(*Dir.glob("#{runtime}/gems/*/lib"))
  end
  require "jekyll"
  require "webrick"

  host = "127.0.0.1"
  # WEBrick enables address reuse, which can bind an occupied port on Windows.
  port = 41774
  begin
    Socket.open(:INET, :STREAM) { |s| s.bind(Socket.sockaddr_in(port, host)) }
  rescue Errno::EADDRINUSE, Errno::EACCES
    port = 0
  end
  server = WEBrick::HTTPServer.new(BindAddress: host, Port: port, AccessLog: [])
  port = server.config[:Port]
  config = Jekyll.configuration(
    "url" => "http://#{host}:#{port}", "safe" => true,
    "watch" => true, "serving" => true, "force_polling" => true
  )
  Jekyll::Commands::Build.process(config)
  server.mount("/", WEBrick::HTTPServlet::FileHandler, config["destination"])
  unless File.exist?(File.join(config["destination"], "favicon.ico"))
    server.mount_proc("/favicon.ico") { |_, response| response.status = 204 }
  end
  trap("INT") { server.shutdown }
  File.write(port_file, port)
  open_home(port)
  server.start
end
