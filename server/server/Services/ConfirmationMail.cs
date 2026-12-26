using Microsoft.AspNetCore.Identity;
using server.Models;
using System.Net;
using System.Net.Mail;

namespace server.Services;

public class ConfirmationMail(UserManager<User> users, IConfiguration config,
    IWebHostEnvironment env, ILogger<ConfirmationMail> logger)
{
    public async Task SendAsync(User user)
    {
        var code = await users.GenerateEmailConfirmationTokenAsync(user);
        var body = $"Paste this code into the email confirmation form:\n\n{code}";
        if (env.IsDevelopment() && config.GetValue<bool>("Mail:LocalPickup"))
        {
            var folder = Path.Combine(Environment.GetFolderPath(
                Environment.SpecialFolder.LocalApplicationData), "ServerAuthDemo", "mail");
            Directory.CreateDirectory(folder);
            await File.WriteAllTextAsync(Path.Combine(folder, $"{Guid.NewGuid():N}.txt"),
                $"To: {user.Email}\n{body}");
            return;
        }

        try
        {
            using var client = new SmtpClient(config["Mail:Host"]!, config.GetValue("Mail:Port", 587))
            {
                EnableSsl = true,
                Credentials = new NetworkCredential(config["Mail:Username"], config["Mail:Password"])
            };
            using var message = new MailMessage(config["Mail:From"]!, user.Email!,
                "Confirm your email", body);
            await client.SendMailAsync(message);
        }
        catch (Exception ex) when (ex is SmtpException or ArgumentException or InvalidOperationException or FormatException)
        {
            logger.LogError("Confirmation delivery failed ({Type}). Check SMTP configuration and retry via resend.", ex.GetType().Name);
        }
    }
}
